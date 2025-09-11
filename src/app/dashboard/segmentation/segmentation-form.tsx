'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, Loader2 } from 'lucide-react';
import { handleGenerateSegments } from './actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const sampleData = `Member ID,Last Visit,Classes Attended (Month),Services Used,Subscription Type
1,2024-07-20,8,"Gym, Classes",Premium
2,2024-07-15,2,"Gym",Basic
3,2024-07-21,12,"Gym, Classes, Personal Training",VIP
4,2024-06-10,1,"Gym",Basic
5,2024-07-18,5,"Gym, Sauna",Premium
6,2024-07-19,10,"Gym, Classes",Premium
7,2024-07-02,3,"Gym",Student Pass
8,2024-07-22,15,"Gym, Classes, Personal Training, Towel Service",VIP`;

export function SegmentationForm() {
  const [memberData, setMemberData] = useState(sampleData);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setResult('');

    const response = await handleGenerateSegments(memberData);

    if (response.success) {
      setResult(response.data!);
    } else {
      setError(response.error!);
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Analyze Member Data</CardTitle>
          <CardDescription>
            Input raw member data (e.g., CSV format) to generate customer segments. 
            The AI will identify patterns in attendance, service use, and subscriptions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Paste member data here..."
            value={memberData}
            onChange={(e) => setMemberData(e.target.value)}
            rows={10}
            className="font-code text-sm"
          />
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <BrainCircuit className="mr-2 h-4 w-4" />
                Generate Segments
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {error && (
        <Alert variant="destructive" className="mt-4">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {result && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="font-headline">Identified Customer Segments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-invert max-w-none whitespace-pre-wrap">
              {result}
            </div>
          </CardContent>
        </Card>
      )}
    </form>
  );
}
