import { SegmentationForm } from "./segmentation-form";

export default function SegmentationPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold font-headline">AI Customer Segmentation</h1>
        <p className="text-muted-foreground">
          Improve ad targeting and profitability by understanding your members.
        </p>
      </div>
      <SegmentationForm />
    </div>
  );
}
