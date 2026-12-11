import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { stores, medications } from '@/lib/dummy-data';

export default function InventoryPage() {
  // Assuming the logged-in vendor is the first one in dummy data
  const myStore = stores[0];

  const getMedicationName = (id: string) =>
    medications.find((m) => m.id === id)?.name || 'Unknown';
    
  const getStockVariant = (stock: 'In Stock' | 'Low Stock' | 'Out of Stock') => {
    switch (stock) {
      case 'In Stock':
        return 'default';
      case 'Low Stock':
        return 'secondary';
      case 'Out of Stock':
        return 'destructive';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Inventory Management</h1>
          <p className="text-muted-foreground">
            View and manage your store&apos;s medicine stock.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Medicine
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{myStore.name}</CardTitle>
          <CardDescription>Your current inventory list.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Medicine</TableHead>
                <TableHead>Stock Status</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {myStore.medicines.map((med) => (
                <TableRow key={med.medicationId}>
                  <TableCell className="font-medium">
                    {getMedicationName(med.medicationId)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStockVariant(med.stock)}>{med.stock}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    ${med.price.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
