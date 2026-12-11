import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Pill, PlusCircle, Stethoscope, Clock, AlarmClock } from 'lucide-react';
import { prescriptions } from '@/lib/dummy-data';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

export default function PrescriptionsPage() {
  const nextPrescription = prescriptions.sort((a, b) => a.nextDose.getTime() - b.nextDose.getTime())[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Your Prescriptions</h1>
          <p className="text-muted-foreground">
            Manage your medications and view their details.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Prescription
        </Button>
      </div>

       <Card className="bg-gradient-to-br from-primary/20 to-accent/20">
        <CardHeader>
            <div className="flex items-center gap-2 text-muted-foreground">
              <AlarmClock className="h-5 w-5" />
              <CardDescription>Next Dose Reminder</CardDescription>
            </div>
            <CardTitle className="flex items-center gap-3">
              <Pill className="h-8 w-8 text-primary" />
              <span>{nextPrescription.medication.name}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold font-headline">
              {format(nextPrescription.nextDose, 'h:mm a')}
            </p>
            <p className="text-muted-foreground">
              {nextPrescription.dosage}
            </p>
          </CardContent>
      </Card>


      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {prescriptions.map((p) => (
          <Card key={p.id} className="flex flex-col shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                {p.medication.name}
              </CardTitle>
              <CardDescription>{p.medication.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <div className="text-lg font-semibold">
                <Badge>{p.dosage}</Badge> - <Badge variant="secondary">{p.frequency}</Badge>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Stethoscope className="h-4 w-4" />
                  <span>Prescribed by: {p.doctor.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>Timings: {p.timings.join(', ')}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
