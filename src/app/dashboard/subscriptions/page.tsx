
'use client';

import { useState, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { mockSubscriptions } from "@/lib/data";
import { MoreHorizontal, PlusCircle, Check, Trash2, Edit, DollarSign, CheckCircle, XCircle } from "lucide-react";
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { Subscription } from '@/lib/types';
import { SubscriptionForm } from './subscription-form';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StatsCard } from '@/components/dashboard/stats-card';

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useLocalStorage<Subscription[]>('subscriptions', mockSubscriptions);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Subscription | null>(null);
  const [planToDelete, setPlanToDelete] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('all');

  const handleEdit = (plan: Subscription) => {
    setSelectedPlan(plan);
    setIsFormOpen(true);
  };

  const handleCreate = () => {
    setSelectedPlan(null);
    setIsFormOpen(true);
  };
  
  const handleDeleteClick = (id: string) => {
    setPlanToDelete(id);
    setIsAlertOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (planToDelete) {
      setSubscriptions(subscriptions.filter(s => s.id !== planToDelete));
      setPlanToDelete(null);
    }
    setIsAlertOpen(false);
  };

  const handleFormSubmit = (values: Omit<Subscription, 'id' | 'features'> & { id?: string; features: string }) => {
    const featuresArray = values.features.split(',').map(f => f.trim()).filter(f => f);

    if (selectedPlan) {
      // Edit
      setSubscriptions(subscriptions.map(s => s.id === selectedPlan.id ? { ...s, ...values, features: featuresArray } : s));
    } else {
      // Create
      const newSubscription: Subscription = {
        ...values,
        id: `sub_${Date.now()}`,
        features: featuresArray,
        price: Number(values.price)
      };
      setSubscriptions([...subscriptions, newSubscription]);
    }
    setIsFormOpen(false);
    setSelectedPlan(null);
  };
  
  const filteredSubscriptions = useMemo(() => {
    if (activeTab === 'active') {
      return subscriptions.filter(s => s.status === 'Active');
    }
    if (activeTab === 'archived') {
      return subscriptions.filter(s => s.status === 'Archived');
    }
    return subscriptions;
  }, [subscriptions, activeTab]);

  const totalRevenue = useMemo(() => {
    return subscriptions
      .filter(s => s.status === 'Active')
      .reduce((acc, sub) => acc + sub.price, 0);
  }, [subscriptions]);

  const activeCount = useMemo(() => {
    return subscriptions.filter(s => s.status === 'Active').length;
  }, [subscriptions]);
  
  const archivedCount = useMemo(() => {
    return subscriptions.filter(s => s.status === 'Archived').length;
  }, [subscriptions]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4 justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-headline">Subscription Plans</h1>
          <p className="text-muted-foreground">Manage your gym's subscription tiers.</p>
        </div>
        <Button onClick={handleCreate}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Plan
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard 
          title="Total Monthly Revenue" 
          value={`$${totalRevenue.toFixed(2)}`} 
          icon={DollarSign}
        />
        <StatsCard 
          title="Active Plans" 
          value={activeCount.toString()}
          icon={CheckCircle}
        />
        <StatsCard 
          title="Archived Plans" 
          value={archivedCount.toString()}
          icon={XCircle}
        />
      </div>

      <SubscriptionForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        defaultValues={selectedPlan}
      />
      
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the subscription plan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Card>
        <CardContent className="pt-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-4">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="archived">Archived</TabsTrigger>
            </TabsList>
          </Tabs>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Plan Name</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="hidden md:table-cell">Features</TableHead>
                <TableHead>Status</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSubscriptions.map((plan) => (
                <TableRow key={plan.id}>
                  <TableCell className="font-medium">{plan.name}</TableCell>
                  <TableCell>${plan.price.toFixed(2)}/mo</TableCell>
                  <TableCell className="hidden md:table-cell">
                    <ul className="space-y-1">
                    {plan.features.map(feature => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary" /> 
                        <span>{feature}</span>
                      </li>
                    ))}
                    </ul>
                  </TableCell>
                  <TableCell>
                    <Badge variant={plan.status === 'Active' ? 'default' : 'secondary'}
                           className={plan.status === 'Active' ? 'bg-green-600/20 text-green-400 border-green-600/20' : 'bg-gray-600/20 text-gray-400 border-gray-600/20'}>
                      {plan.status}
                    </Badge>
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
                        <DropdownMenuItem onClick={() => handleEdit(plan)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDeleteClick(plan.id)} className="text-destructive focus:bg-destructive/20 focus:text-destructive">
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
