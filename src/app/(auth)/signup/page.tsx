'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function SignupPage() {
  const [role, setRole] = useState('');
  const router = useRouter();

  const handleNext = () => {
    if (role) {
      router.push(`/signup/${role}`);
    }
  };

  return (
    <Card className="w-full max-w-md">
        <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline">Join MediTrack Pro</CardTitle>
            <CardDescription>Choose your account type to get started.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="space-y-2">
                <label htmlFor="role-select" className="text-sm font-medium">I am signing up as a...</label>
                <Select onValueChange={setRole} value={role}>
                    <SelectTrigger id="role-select">
                        <SelectValue placeholder="Select an account type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="customer">Customer</SelectItem>
                        <SelectItem value="doctor" disabled>Doctor (Coming Soon)</SelectItem>
                        <SelectItem value="vendor" disabled>Vendor (Coming Soon)</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Button onClick={handleNext} disabled={!role} className="w-full">
                Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <div className="mt-4 text-center text-sm">
                Already have an account?{' '}
                <Link href="/login" className="underline">
                    Login
                </Link>
            </div>
        </CardContent>
    </Card>
  );
}
