
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, PlusCircle, Trash2, Edit } from "lucide-react";
import { useLocalStorage } from '@/hooks/use-local-storage';
import { mockAdvertisements } from "@/lib/data";
import type { Advertisement } from '@/lib/types';
import { AdvertisementForm } from './advertisement-form';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Switch } from '@/components/ui/switch';

export default function AdvertisementsPage() {
  const [advertisements, setAdvertisements] = useLocalStorage<Advertisement[]>('advertisements', mockAdvertisements);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [isStatusAlertOpen, setIsStatusAlertOpen] = useState(false);
  const [selectedAd, setSelectedAd] = useState<Advertisement | null>(null);
  const [adToDelete, setAdToDelete] = useState<string | null>(null);
  const [adToUpdate, setAdToUpdate] = useState<Advertisement | null>(null);

  const handleEdit = (ad: Advertisement) => {
    setSelectedAd(ad);
    setIsFormOpen(true);
  };

  const handleCreate = () => {
    setSelectedAd(null);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setAdToDelete(id);
    setIsDeleteAlertOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (adToDelete) {
      setAdvertisements(advertisements.filter(ad => ad.id !== adToDelete));
      setAdToDelete(null);
    }
    setIsDeleteAlertOpen(false);
  };

  const handleFormSubmit = (values: Omit<Advertisement, 'id'>) => {
    if (selectedAd) {
      // Edit
      setAdvertisements(advertisements.map(ad => ad.id === selectedAd.id ? { ...ad, ...values } : ad));
    } else {
      // Create
      const newAd: Advertisement = {
        ...values,
        id: `ad_${Date.now()}`,
      };
      setAdvertisements([...advertisements, newAd]);
    }
    setIsFormOpen(false);
    setSelectedAd(null);
  };

  const handleStatusToggle = (ad: Advertisement) => {
    setAdToUpdate(ad);
    setIsStatusAlertOpen(true);
  };

  const handleStatusChangeConfirm = () => {
    if (adToUpdate) {
      const newStatus = adToUpdate.status === 'Active' ? 'Inactive' : 'Active';
      setAdvertisements(advertisements.map(ad => ad.id === adToUpdate.id ? { ...ad, status: newStatus } : ad));
    }
    setIsStatusAlertOpen(false);
    setAdToUpdate(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-headline">Advertisements</h1>
          <p className="text-muted-foreground">Manage your promotional content.</p>
        </div>
        <Button onClick={handleCreate}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Ad
        </Button>
      </div>

      <AdvertisementForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        defaultValues={selectedAd}
      />

      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the advertisement.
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
              Are you sure you want to change the status for "{adToUpdate?.title}"?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setAdToUpdate(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleStatusChangeConfirm}>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Image</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {advertisements.map((ad) => (
                <TableRow key={ad.id}>
                  <TableCell>
                    <Image
                      src={ad.imageUrl}
                      alt={ad.title}
                      width={80}
                      height={50}
                      className="rounded-md object-cover"
                      data-ai-hint="advertisement marketing"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{ad.title}</TableCell>
                  <TableCell>
                    <Switch
                      checked={ad.status === 'Active'}
                      onCheckedChange={() => handleStatusToggle(ad)}
                      aria-label="Advertisement status"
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
                        <DropdownMenuItem onClick={() => handleEdit(ad)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDeleteClick(ad.id)} className="text-destructive focus:bg-destructive/20 focus:text-destructive">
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
