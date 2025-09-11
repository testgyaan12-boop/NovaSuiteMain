
'use client';

import React, { useState, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MoreHorizontal, PlusCircle, Trash2, Edit, XCircle } from "lucide-react";
import { useLocalStorage } from '@/hooks/use-local-storage';
import { mockUsers, mockClients } from "@/lib/data";
import type { User, Client } from '@/lib/types';
import { UserForm } from './user-form';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Switch } from '@/components/ui/switch';

function UserPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const clientId = searchParams.get('clientId');
  
  const [users, setUsers] = useLocalStorage<User[]>('users', mockUsers);
  const [clients] = useLocalStorage<Client[]>('clients', mockClients);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [isStatusAlertOpen, setIsStatusAlertOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  const [userToUpdate, setUserToUpdate] = useState<User | null>(null);


  const filteredUsers = useMemo(() => {
    if (!clientId) {
      return users;
    }
    return users.filter(user => user.clientId === clientId);
  }, [users, clientId]);

  const clientName = useMemo(() => {
    if (!clientId) return null;
    const client = clients.find(c => c.id === clientId);
    return client ? client.name : null;
  }, [clients, clientId]);

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setIsFormOpen(true);
  };

  const handleCreate = () => {
    setSelectedUser(null);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setUserToDelete(id);
    setIsDeleteAlertOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (userToDelete) {
      setUsers(users.filter(u => u.id !== userToDelete));
      setUserToDelete(null);
    }
    setIsDeleteAlertOpen(false);
  };

  const handleFormSubmit = (values: Omit<User, 'id' | 'avatar'> & { id?: string }) => {
    if (selectedUser) {
      // Edit
      setUsers(users.map(u => u.id === selectedUser.id ? { ...u, ...values, avatar: values.name.charAt(0).toUpperCase() } : u));
    } else {
      // Create
      const newUser: User = {
        ...values,
        id: `usr_${Date.now()}`,
        avatar: values.name.charAt(0).toUpperCase(),
      };
      setUsers([...users, newUser]);
    }
    setIsFormOpen(false);
    setSelectedUser(null);
  };

  const handleStatusToggle = (user: User) => {
    setUserToUpdate(user);
    setIsStatusAlertOpen(true);
  };

  const handleStatusChangeConfirm = () => {
    if (userToUpdate) {
      const newStatus = userToUpdate.status === 'Active' ? 'Inactive' : 'Active';
      setUsers(users.map(u => u.id === userToUpdate.id ? { ...u, status: newStatus } : u));
    }
    setIsStatusAlertOpen(false);
    setUserToUpdate(null);
  };

  const clearFilter = () => {
    router.push('/dashboard/users');
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-headline">User Management</h1>
          {clientName ? (
            <div className="flex items-center gap-2">
              <p className="text-muted-foreground">Showing users for: <span className="font-semibold text-foreground">{clientName}</span></p>
              <Button variant="ghost" size="icon" className="h-5 w-5" onClick={clearFilter}>
                <XCircle className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <p className="text-muted-foreground">Administer all user accounts.</p>
          )}
        </div>
        <Button onClick={handleCreate}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      <UserForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        defaultValues={selectedUser}
        clients={clients}
      />

      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the user account.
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
              Are you sure you want to change the status for {userToUpdate?.name}? 
              This will change their ability to access the system.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setUserToUpdate(null)}>Cancel</AlertDialogCancel>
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
                <TableHead className="hidden md:table-cell">Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{user.avatar}</AvatarFallback>
                      </Avatar>
                      <span>{user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{user.email}</TableCell>
                  <TableCell className="hidden md:table-cell">{user.role}</TableCell>
                  <TableCell>
                    <Switch
                        id={`status-switch-${user.id}`}
                        checked={user.status === 'Active'}
                        onCheckedChange={() => handleStatusToggle(user)}
                        aria-label="User status"
                      />
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleEdit(user)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDeleteClick(user.id)} className="text-destructive focus:bg-destructive/20 focus:text-destructive">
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

export default function UsersPage() {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <UserPageContent />
    </React.Suspense>
  )
}
