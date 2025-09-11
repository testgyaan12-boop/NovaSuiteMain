import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { mockTransactions } from "@/lib/data";
import { MoreHorizontal, Download } from "lucide-react";
import { format } from 'date-fns';

export default function TransactionsPage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-headline">Transactions</h1>
          <p className="text-muted-foreground">Monitor all payment activity.</p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden sm:table-cell">Transaction ID</TableHead>
                <TableHead>User</TableHead>
                <TableHead className="hidden md:table-cell">Subscription</TableHead>
                <TableHead className="hidden lg:table-cell">Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockTransactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="hidden sm:table-cell font-mono text-xs">{transaction.id}</TableCell>
                  <TableCell>
                    <div className="font-medium">{transaction.user.name}</div>
                    <div className="text-sm text-muted-foreground hidden md:inline">{transaction.user.email}</div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{transaction.subscription}</TableCell>
                  <TableCell className="hidden lg:table-cell">{format(new Date(transaction.date), 'MMM d, yyyy')}</TableCell>
                  <TableCell>
                    <Badge variant={transaction.status === 'Paid' ? 'default' : transaction.status === 'Pending' ? 'secondary' : 'destructive'} 
                           className={transaction.status === 'Paid' ? 'bg-green-600/20 text-green-400 border-green-600/20' : 
                                      transaction.status === 'Pending' ? 'bg-yellow-600/20 text-yellow-400 border-yellow-600/20' : 
                                      'bg-red-600/20 text-red-400 border-red-600/20'}>
                        {transaction.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">${transaction.amount.toFixed(2)}</TableCell>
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
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Refund</DropdownMenuItem>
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
