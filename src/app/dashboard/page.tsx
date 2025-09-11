import { StatsCard } from "@/components/dashboard/stats-card";
import { OverviewChart } from "@/components/dashboard/overview-chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Users, Activity, CreditCard } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { mockTransactions } from "@/lib/data";

export default function DashboardPage() {
  const recentTransactions = mockTransactions.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title="Total Revenue" 
          value="$45,231.89" 
          description="+20.1% from last month"
          icon={DollarSign}
        />
        <StatsCard 
          title="Active Subscriptions" 
          value="+2350"
          description="+180.1% from last month"
          icon={Users}
        />
        <StatsCard 
          title="Total Users" 
          value="+12,234"
          description="+19% from last month"
          icon={Activity}
        />
        <StatsCard 
          title="New Transactions" 
          value="+573"
          description="+201 since last hour"
          icon={CreditCard}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <OverviewChart />
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Recent Transactions</CardTitle>
            <CardDescription>
              You made 265 transactions this month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead className="hidden sm:table-cell">Subscription</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.map(transaction => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div className="font-medium">{transaction.user.name}</div>
                      <div className="text-sm text-muted-foreground hidden md:inline">{transaction.user.email}</div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{transaction.subscription}</TableCell>
                    <TableCell>
                      <Badge variant={transaction.status === 'Paid' ? 'default' : transaction.status === 'Pending' ? 'secondary' : 'destructive'} 
                             className={transaction.status === 'Paid' ? 'bg-green-600/20 text-green-400 border-green-600/20' : 
                                        transaction.status === 'Pending' ? 'bg-yellow-600/20 text-yellow-400 border-yellow-600/20' : 
                                        'bg-red-600/20 text-red-400 border-red-600/20'}>
                        {transaction.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">${transaction.amount.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
