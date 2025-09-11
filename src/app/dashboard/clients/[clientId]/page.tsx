
'use client';

import { useMemo } from 'react';
import { notFound, useRouter, useParams } from 'next/navigation';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { mockClients, mockUsers, mockTransactions, mockSubscriptions } from '@/lib/data';
import type { Client, User, Transaction, Subscription } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatsCard } from '@/components/dashboard/stats-card';
import { DollarSign, Users, Activity, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ClientDetailPage() {
  const router = useRouter();
  const params = useParams();
  const clientId = params.clientId as string;

  const [clients] = useLocalStorage<Client[]>('clients', mockClients);
  const [users] = useLocalStorage<User[]>('users', mockUsers);
  const [transactions] = useLocalStorage<Transaction[]>('transactions', mockTransactions);
  const [subscriptions] = useLocalStorage<Subscription[]>('subscriptions', mockSubscriptions);

  const { client, clientUsers, clientTransactions, clientMRR } = useMemo(() => {
    const client = clients.find(c => c.id === clientId);
    if (!client) {
      return { client: null, clientUsers: [], clientTransactions: [], clientMRR: 0 };
    }

    const clientUsers = users.filter(u => u.clientId === clientId);
    const clientUserIds = clientUsers.map(u => u.id);

    const clientTransactions = transactions.filter(t => clientUserIds.includes(t.userId));

    const subscriptionMap = new Map<string, number>();
    subscriptions.forEach(sub => subscriptionMap.set(sub.name, sub.price));

    const clientMRR = clientTransactions
      .filter(t => t.status === 'Paid')
      .reduce((acc, t) => {
        return acc + (subscriptionMap.get(t.subscription) || 0);
      }, 0);
      
    // For simplicity, we'll calculate MRR based on all paid transactions. A real implementation would be more complex.
    const monthlyTransactions = clientUsers.reduce((acc, user) => {
        const userSubscription = subscriptions.find(s => s.name === "Premium" || s.name === "VIP" || s.name === "Basic");
        if(userSubscription && user.status === 'Active'){
            return acc + userSubscription.price;
        }
        return acc;
    }, 0);


    return { client, clientUsers, clientTransactions, clientMRR: monthlyTransactions };
  }, [clientId, clients, users, transactions, subscriptions]);

  if (!client) {
    notFound();
  }
  
  const activeUsers = clientUsers.filter(u => u.status === 'Active').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
        <div className="flex items-center space-x-4">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="text-2xl">{client.avatar}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-bold font-headline">{client.name}</h1>
            <p className="text-muted-foreground">{client.email}</p>
          </div>
        </div>
        <Button variant="outline" onClick={() => router.push('/dashboard/clients')} className="w-full sm:w-auto">
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Clients
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard 
          title="Monthly Recurring Revenue" 
          value={`$${clientMRR.toFixed(2)}`}
          icon={DollarSign}
        />
        <StatsCard 
          title="Active Users" 
          value={activeUsers.toString()}
          icon={Users}
        />
        <StatsCard 
          title="Client Status" 
          value={client.status}
          icon={Activity}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Associated Users</CardTitle>
            <CardDescription>Users belonging to {client.name}.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead className="hidden sm:table-cell">Role</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clientUsers.map(user => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>{user.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{user.name}</div>
                          <div className="text-sm text-muted-foreground sm:hidden">{user.role}</div>
                          <div className="text-sm text-muted-foreground">{user.email}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{user.role}</TableCell>
                    <TableCell>
                       <Badge variant={user.status === 'Active' ? 'default' : 'secondary'}
                           className={user.status === 'Active' ? 'bg-green-600/20 text-green-400 border-green-600/20' : 'bg-gray-600/20 text-gray-400 border-gray-600/20'}>
                        {user.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Latest transactions from {client.name}'s users.</CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead className="hidden sm:table-cell">Subscription</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clientTransactions.slice(0, 5).map(transaction => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div className="font-medium">{transaction.user.name}</div>
                      <div className="text-sm text-muted-foreground">{transaction.user.email}</div>
                      <div className="text-sm text-muted-foreground sm:hidden mt-1">{transaction.subscription}</div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{transaction.subscription}</TableCell>
                    <TableCell className="text-right">${transaction.amount.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
