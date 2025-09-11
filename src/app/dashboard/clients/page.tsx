
'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MoreHorizontal, PlusCircle, Trash2, Edit } from "lucide-react";
import { useLocalStorage } from '@/hooks/use-local-storage';
import { mockClients, mockUsers } from "@/lib/data";
import type { Client, User } from '@/lib/types';
import { ClientForm } from './client-form';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Switch } from '@/components/ui/switch';

export default function ClientsPage() {
  const router = useRouter();
  const [clients, setClients] = useLocalStorage<Client[]>('clients', mockClients);
  const [users] = useLocalStorage<User[]>('users', mockUsers);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [isStatusAlertOpen, setIsStatusAlertOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [clientToDelete, setClientToDelete] = useState<string | null>(null);
  const [clientToUpdate, setClientToUpdate] = useState<Client | null>(null);

  const clientUserCounts = useMemo(() => {
    const counts: { [clientId: string]: number } = {};
    clients.forEach(client => {
      counts[client.id] = users.filter(user => user.clientId === client.id).length;
    });
    return counts;
  }, [clients, users]);

  const handleEdit = (client: Client) => {
    setSelectedClient(client);
    setIsFormOpen(true);
  };

  const handleCreate = () => {
    setSelectedClient(null);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setClientToDelete(id);
    setIsDeleteAlertOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (clientToDelete) {
      setClients(clients.filter(c => c.id !== clientToDelete));
      setClientToDelete(null);
    }
    setIsDeleteAlertOpen(false);
  };

  const handleFormSubmit = (values: Omit<Client, 'id' | 'avatar'> & { id?: string }) => {
    if (selectedClient) {
      // Edit
      setClients(clients.map(c => c.id === selectedClient.id ? { ...c, ...values, avatar: values.name.charAt(0).toUpperCase() } : c));
    } else {
      // Create
      const newClient: Client = {
        ...values,
        id: `cli_${Date.now()}`,
        avatar: values.name.charAt(0).toUpperCase(),
      };
      setClients([...clients, newClient]);
    }
    setIsFormOpen(false);
    setSelectedClient(null);
  };

  const handleStatusToggle = (client: Client) => {
    setClientToUpdate(client);
    setIsStatusAlertOpen(true);
  };

  const handleStatusChangeConfirm = () => {
    if (clientToUpdate) {
      const newStatus = clientToUpdate.status === 'Active' ? 'Inactive' : 'Active';
      setClients(clients.map(c => c.id === clientToUpdate.id ? { ...c, status: newStatus } : c));
    }
    setIsStatusAlertOpen(false);
    setClientToUpdate(null);
  };
  
  const handleRowClick = (clientId: string) => {
    router.push(`/dashboard/users?clientId=${clientId}`);
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-headline">Client Management</h1>
          <p className="text-muted-foreground">Manage client accounts and their users.</p>
        </div>
        <Button onClick={handleCreate}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Client
        </Button>
      </div>

      <ClientForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        defaultValues={selectedClient}
      />

      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the client account.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={isStatusAlertOpen} onOpenChange={setIsStatusAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Status Change</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to change the status for {clientToUpdate?.name}? 
              This will change their active status.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setClientToUpdate(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleStatusChangeConfirm}>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden sm:table-cell">Email</TableHead>
                <TableHead className="hidden md:table-cell">Users</TableHead>
                <TableHead>Status</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.id} onClick={() => handleRowClick(client.id)} className="cursor-pointer">
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{client.avatar}</AvatarFallback>
                      </Avatar>
                      <span>{client.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{client.email}</TableCell>
                   <TableCell className="hidden md:table-cell">
                    <Badge variant="outline">{clientUserCounts[client.id] || 0}</Badge>
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Switch
                      id={`status-switch-${client.id}`}
                      checked={client.status === 'Active'}
                      onCheckedChange={() => handleStatusToggle(client)}
                      aria-label="Client status"
                    />
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleEdit(client)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDeleteClick(client.id)} className="text-destructive focus:bg-destructive/20 focus:text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
