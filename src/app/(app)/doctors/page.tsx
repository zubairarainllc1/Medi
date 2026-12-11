import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { doctors } from '@/lib/dummy-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DoctorsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Find a Doctor</h1>
        <p className="text-muted-foreground">
          Browse through specialists and find the right one for you.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {doctors.map((doctor) => (
          <Card key={doctor.id} className="overflow-hidden text-center">
            <CardHeader className="items-center bg-secondary/50 p-6">
              <div className="relative h-32 w-32">
                <Image
                  src={doctor.avatar}
                  alt={doctor.name}
                  fill
                  className="rounded-full border-4 border-white object-cover shadow-md"
                  data-ai-hint="doctor headshot"
                />
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <CardTitle className="text-xl">{doctor.name}</CardTitle>
              <CardDescription className="mt-1 text-primary">
                {doctor.specialty}
              </CardDescription>
              <Button asChild className="mt-4" variant="outline">
                <Link href={`/doctors/${doctor.id}`}>View Profile</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
