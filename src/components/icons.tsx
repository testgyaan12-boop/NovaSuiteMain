import { Weight } from 'lucide-react';

export function ApexLogo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 text-foreground ${className}`}>
      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <Weight className="h-6 w-6" />
      </div>
      <h1 className="text-xl font-bold font-headline tracking-tighter">
        Apex Gym Manager
      </h1>
    </div>
  );
}
