
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ApexLogo } from '@/components/icons';
import { useLocalStorage } from '@/hooks/use-local-storage';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [, setAuthToken] = useLocalStorage('authToken', null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy authentication: In a real app, you'd validate credentials
    if (email && password) {
      const dummyToken = `dummy_token_${Date.now()}`;
      setAuthToken(dummyToken);
      router.push('/dashboard');
    } else {
      alert('Please enter email and password');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="w-full max-w-md mx-4">
        <form onSubmit={handleLogin}>
          <Card>
            <CardHeader className="space-y-4">
              <div className="flex justify-center">
                <ApexLogo />
              </div>
              <CardTitle className="text-center">Welcome Back</CardTitle>
              <CardDescription className="text-center">
                Enter your credentials to access your account
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@apex.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full">
                Sign In
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </div>
  );
}
