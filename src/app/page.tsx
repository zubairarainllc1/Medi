import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Header from '@/components/header';
import Footer from '@/components/footer';
import {
  HeartPulse,
  Search,
  FlaskConical,
  Stethoscope,
  Pill,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const FeatureCard = ({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) => (
  <div className="flex flex-col items-center p-6 text-center">
    <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
      <Icon className="h-10 w-10" />
    </div>
    <h3 className="mb-2 text-xl font-bold font-headline">{title}</h3>
    <p className="text-muted-foreground">{description}</p>
  </div>
);

const HowItWorksStep = ({
  icon: Icon,
  step,
  title,
  description,
}: {
  icon: React.ElementType;
  step: string;
  title: string;
  description: string;
}) => (
  <div className="relative flex items-start gap-6">
    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-primary/10 font-headline text-3xl font-bold text-primary">
      <Icon className="h-8 w-8" />
    </div>
    <div>
      <p className="mb-1 font-semibold text-primary">{step}</p>
      <h4 className="mb-2 text-xl font-bold font-headline">{title}</h4>
      <p className="text-muted-foreground">{description}</p>
    </div>
  </div>
);

const TestimonialCard = ({
  image,
  name,
  handle,
  testimonial,
}: {
  image: string;
  name: string;
  handle: string;
  testimonial: string;
}) => (
  <Card className="h-full border-2 border-transparent bg-secondary/50 transition-all hover:border-primary/50 hover:shadow-xl">
    <CardContent className="p-6">
      <p className="mb-6 text-muted-foreground">&quot;{testimonial}&quot;</p>
      <div className="flex items-center gap-4">
        <Avatar>
          <AvatarImage src={image} alt={name} data-ai-hint="person photo" />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-sm text-muted-foreground">{handle}</p>
        </div>
      </div>
    </CardContent>
  </Card>
);

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="flex w-full items-center border-b py-20 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
              <div className="flex flex-col justify-center space-y-6">
                <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                  Your Health, Simplified.
                </h1>
                <p className="max-w-[600px] text-lg text-foreground/80 md:text-xl">
                  MediTrack Pro is your personal health companion. Manage
                  prescriptions, find pharmacies, and check for medication
                  interactions—all in one place.
                </p>
                <div className="flex flex-col gap-4 min-[400px]:flex-row">
                  <Button asChild size="lg" className="shadow-lg shadow-primary/20">
                    <Link href="/signup">Get Started For Free</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href="#features">Learn More</Link>
                  </Button>
                </div>
              </div>
              <div className="relative hidden h-80 w-full lg:block lg:h-96">
                {heroImage && (
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    data-ai-hint={heroImage.imageHint}
                    fill
                    className="rounded-xl object-cover shadow-2xl"
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full bg-muted/50 py-20 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mb-12 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Everything You Need for Better Health Management
              </h2>
              <p className="mx-auto mt-4 max-w-[700px] text-lg text-muted-foreground md:text-xl">
                Take control of your health journey with our powerful,
                easy-to-use tools.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <FeatureCard
                icon={Search}
                title="Find Medications Fast"
                description="Quickly search for medications and compare prices at local pharmacies to find the best option for you."
              />
              <FeatureCard
                icon={FlaskConical}
                title="Interaction Checker"
                description="Our AI-powered tool analyzes your medications for potential interactions, helping you stay safe."
              />
              <FeatureCard
                icon={Pill}
                title="Prescription Reminders"
                description="Never miss a dose. Get timely reminders and manage all your prescriptions in one simple schedule."
              />
              <FeatureCard
                icon={Stethoscope}
                title="Connect with Doctors"
                description="Browse profiles of trusted healthcare professionals and book appointments with ease."
              />
              <FeatureCard
                icon={ShieldCheck}
                title="Secure & Private"
                description="Your health data is encrypted and stored securely. We prioritize your privacy above all else."
              />
              <FeatureCard
                icon={Zap}
                title="Instant Access"
                description="MediTrack Pro is fast, responsive, and works on all your devices, wherever you are."
              />
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="w-full py-20 md:py-24 lg:py-32">
          <div className="container mx-auto grid items-center gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-20">
            <div className="space-y-12">
              <HowItWorksStep
                icon={Search}
                step="Step 1"
                title="Search for Your Medication"
                description="Enter the names of the medications you need. Add one or multiple to create your list."
              />
              <HowItWorksStep
                icon={Stethoscope}
                step="Step 2"
                title="Find a Store and Compare"
                description="We'll show you which nearby pharmacies have your medications in stock and how much they cost."
              />
              <HowItWorksStep
                icon={HeartPulse}
                step="Step 3"
                title="Stay Healthy & Informed"
                description="Place orders, manage prescriptions, and use our tools to stay on top of your health journey."
              />
            </div>
            <div className="relative hidden h-[500px] w-full lg:block">
              <Image
                src={
                  PlaceHolderImages.find((img) => img.id === 'how-it-works-1')
                    ?.imageUrl || ''
                }
                alt="A person using a smartphone to manage their health."
                fill
                className="rounded-xl object-cover shadow-2xl"
                data-ai-hint="health app on phone"
              />
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="w-full bg-muted/50 py-20 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mb-12 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Loved by Users Everywhere
              </h2>
              <p className="mx-auto mt-4 max-w-[700px] text-lg text-muted-foreground md:text-xl">
                See what our users have to say about how MediTrack Pro has
                simplified their lives.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <TestimonialCard
                image={
                  PlaceHolderImages.find((img) => img.id === 'testimonial-1')
                    ?.imageUrl || ''
                }
                name="Sarah J."
                handle="@sjohnson"
                testimonial="This app is a lifesaver! I used to struggle with keeping track of my parents' medications, but MediTrack Pro makes it so easy. The interaction checker gives me peace of mind."
              />
              <TestimonialCard
                image={
                  PlaceHolderImages.find((img) => img.id === 'testimonial-2')
                    ?.imageUrl || ''
                }
                name="Michael B."
                handle="@mikeb"
                testimonial="Finding the best price for my prescriptions used to be a chore. Now, I can compare pharmacies in seconds. I've already saved so much money. Highly recommended!"
              />
              <TestimonialCard
                image={
                  PlaceHolderImages.find((img) => img.id === 'testimonial-3')
                    ?.imageUrl || ''
                }
                name="Jessica L."
                handle="@jessL"
                testimonial="As someone with a chronic condition, managing my health is a daily task. MediTrack Pro has become an indispensable part of my routine. It's simple, smart, and reliable."
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-20 md:py-24 lg:py-32">
          <div className="container mx-auto flex flex-col items-center justify-center space-y-6 px-4 text-center md:px-6">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Take the Next Step in Your Health Journey
            </h2>
            <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl">
              Join thousands of users who trust MediTrack Pro to manage their
              health. Sign up today—it's free!
            </p>
            <Button asChild size="lg" className="shadow-lg shadow-primary/20">
              <Link href="/signup">Create Your Free Account</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
