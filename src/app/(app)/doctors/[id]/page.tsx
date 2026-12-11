import { doctors } from '@/lib/dummy-data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MessageSquare } from 'lucide-react';

export default function DoctorProfilePage({ params }: { params: { id: string } }) {
  const doctor = doctors.find((d) => d.id === params.id);

  if (!doctor) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
        <div className="relative h-48 w-48">
          <Image
            src={doctor.avatar}
            alt={doctor.name}
            fill
            className="rounded-full border-4 border-primary/20 object-cover shadow-lg"
            data-ai-hint="doctor headshot"
          />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-bold font-headline">{doctor.name}</h1>
          <p className="mt-2 text-2xl text-primary">{doctor.specialty}</p>
          <p className="mt-4 max-w-prose text-muted-foreground">
            Dr. {doctor.name.split(' ').pop()} is a highly-rated {doctor.specialty.toLowerCase()} with over 15 years of experience. They are dedicated to providing compassionate and comprehensive care to all patients.
          </p>
          <div className="mt-6 flex justify-center gap-2 md:justify-start">
            <Button>
              <Phone className="mr-2 h-4 w-4" />
              Call
            </Button>
            <Button variant="outline">
              <Mail className="mr-2 h-4 w-4" />
              Email
            </Button>
            <Button variant="secondary">
              <MessageSquare className="mr-2 h-4 w-4" />
              Message
            </Button>
          </div>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Professional Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold">Bio</h3>
            <p className="text-muted-foreground">
              Dr. {doctor.name} is a board-certified {doctor.specialty.toLowerCase()} at the city hospital. Known for a patient-centric approach, they specialize in advanced diagnostic techniques and personalized treatment plans.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Education</h3>
            <ul className="list-disc list-inside text-muted-foreground">
                <li>MD from University of Medsville</li>
                <li>Residency at Healton General Hospital</li>
                <li>Fellowship in {doctor.specialty} at the National Health Institute</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
