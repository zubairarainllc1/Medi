import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function VendorDashboardPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Vendor Dashboard</CardTitle>
          <CardDescription>
            Overview of your store&apos;s performance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Analytics and summary cards will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
