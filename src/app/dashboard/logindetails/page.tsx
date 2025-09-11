
'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { mockLoginHistory, mockUsers } from '@/lib/data';
import type { LoginHistory, User } from '@/lib/types';
import { format, isSameDay } from 'date-fns';
import { cn } from '@/lib/utils';

export default function LoginDetailsPage() {
  const [loginHistory] = useLocalStorage<LoginHistory[]>('loginHistory', mockLoginHistory);
  const [users, setUsers] = useLocalStorage<User[]>('users', mockUsers);
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [userToRestrict, setUserToRestrict] = useState<User | null>(null);
  
  const userMap = useMemo(() => {
    const map = new Map<string, User>();
    users.forEach(user => map.set(user.id, user));
    return map;
  }, [users]);

  const filteredHistory = useMemo(() => {
    let history = loginHistory.map(log => ({
      ...log,
      user: userMap.get(log.userId)
    })).filter(log => log.user); // Filter out logs with no matching user

    if (date) {
      history = history.filter(log => isSameDay(new Date(log.date), date));
    }
    return history;
  }, [loginHistory, userMap, date]);
  
  const handleRestrictionToggle = (user: User) => {
    setUserToRestrict(user);
    setIsAlertOpen(true);
  };
  
  const handleRestrictionConfirm = () => {
    if (userToRestrict) {
      setUsers(users.map(u => 
        u.id === userToRestrict.id ? { ...u, isRestricted: !u.isRestricted } : u
      ));
    }
    setIsAlertOpen(false);
    setUserToRestrict(null);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold font-headline">Login Details</h1>
        <p className="text-muted-foreground">Monitor user login activity and manage access.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Login History</CardTitle>
          <CardDescription>Review all login attempts across the platform.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-end mb-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-[240px] justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
             {date && (
                <Button variant="ghost" onClick={() => setDate(undefined)} className="ml-2">
                  Clear
                </Button>
              )}
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead className="hidden sm:table-cell">Date & Time</TableHead>
                <TableHead className="hidden md:table-cell">IP Address</TableHead>
                <TableHead className="hidden lg:table-cell">Device</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Restrict Access</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredHistory.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>
                    <div className="font-medium">{log.user?.name}</div>
                    <div className="text-sm text-muted-foreground hidden md:inline">{log.user?.email}</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{format(new Date(log.date), 'PPpp')}</TableCell>
                  <TableCell className="hidden md:table-cell font-mono text-xs">
                     <a
                        href={`https://www.google.com/search?q=${log.ipAddress}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-primary"
                      >
                        {log.ipAddress}
                      </a>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">{log.device}</TableCell>
                  <TableCell>
                    <Badge variant={log.status === 'Success' ? 'default' : 'destructive'}
                           className={log.status === 'Success' ? 'bg-green-600/20 text-green-400 border-green-600/20' : 'bg-red-600/20 text-red-400 border-red-600/20'}>
                      {log.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {log.user && (
                      <Switch
                        checked={log.user.isRestricted}
                        onCheckedChange={() => handleRestrictionToggle(log.user!)}
                        aria-label={`Restrict ${log.user.name}`}
                      />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will {userToRestrict?.isRestricted ? 'un-restrict' : 'restrict'} the user's access. 
              They {userToRestrict?.isRestricted ? 'will be able to' : 'will not be able to'} log in.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setUserToRestrict(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleRestrictionConfirm}>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
