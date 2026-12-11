'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Pill,
  Search,
  ChevronDown,
  Star,
  X,
  Phone,
  Mail,
  MapPin,
  Stethoscope,
  Building,
  ClipboardList,
  HeartPulse,
} from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { stores, medications, Medication } from '@/lib/dummy-data';
import { Input } from '@/components/ui/input';
import { useState, useMemo, useCallback } from 'react';
import Link from 'next/link';

type SearchResult = {
  store: typeof stores[0];
  available: Medication[];
  unavailable: Medication[];
  rating: number;
};

const FeatureCard = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => (
  <Card className="hover:shadow-lg transition-shadow duration-300">
    <CardHeader className="flex flex-row items-center gap-4">
       <div className="bg-primary/10 p-3 rounded-full">
         <Icon className="h-6 w-6 text-primary" />
       </div>
       <CardTitle className="font-headline text-xl">{title}</CardTitle>
    </CardHeader>
    <CardContent>
       <p className="text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMeds, setSelectedMeds] = useState<Medication[]>([]);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [searched, setSearched] = useState(false);
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);

  const suggestedMeds = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const lowerCaseQuery = searchQuery.toLowerCase();
    return medications.filter(
      (med) =>
        med.name.toLowerCase().includes(lowerCaseQuery) &&
        !selectedMeds.some((selected) => selected.id === med.id)
    );
  }, [searchQuery, selectedMeds]);

  const handleSelectMed = (med: Medication) => {
    setSelectedMeds((prev) => [...prev, med]);
    setSearchQuery('');
    setIsSuggestionsOpen(false);
  };
  
  const handleRemoveMed = (medId: string) => {
    setSelectedMeds((prev) => prev.filter((med) => med.id !== medId));
  };


  const handleSearch = useCallback(() => {
    setSearched(true);
    if (selectedMeds.length === 0) {
      setSearchResults([]);
      return;
    }

    const results = stores.map(store => {
      const available: Medication[] = [];
      const unavailable: Medication[] = [];

      selectedMeds.forEach(med => {
        const storeMed = store.medicines.find(m => m.medicationId === med.id);
        if (storeMed && storeMed.stock !== 'Out of Stock') {
          available.push(med);
        } else {
          unavailable.push(med);
        }
      });
      
      const rating = parseFloat((Math.random() * (5 - 3.5) + 3.5).toFixed(1));

      return { store, available, unavailable, rating };
    });

    setSearchResults(results.sort((a,b) => b.available.length - a.available.length));
    setIsSuggestionsOpen(false);
  }, [selectedMeds]);

  return (
    <div className="grid gap-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold font-headline">Welcome back, Guest!</h1>
        <p className="text-muted-foreground">Here's your health snapshot. Ready to take control?</p>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">
            Find Your Medication
          </CardTitle>
          <CardDescription>
            Search for medications and find them in nearby stores.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex w-full max-w-lg items-start space-x-2">
            <div className="relative w-full">
              <div className="flex items-center space-x-2">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                 <Input
                  type="text"
                  placeholder="e.g., Panadol, Amoxicillin"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    if(!isSuggestionsOpen) setIsSuggestionsOpen(true)
                  }}
                  onFocus={() => setIsSuggestionsOpen(true)}
                  onBlur={() => setTimeout(() => setIsSuggestionsOpen(false), 150)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSearch();
                  }}
                  className="h-12 text-lg pl-10"
                />
              </div>
              
              {isSuggestionsOpen && suggestedMeds.length > 0 && (
                <Card className="absolute z-10 mt-1 w-full shadow-lg">
                  <CardContent className="p-2">
                    <ul className="space-y-1">
                      {suggestedMeds.map((med) => (
                        <li
                          key={med.id}
                          className="cursor-pointer rounded-md p-2 hover:bg-accent"
                          onMouseDown={() => handleSelectMed(med)}
                        >
                          {med.name}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>
             <Button onClick={handleSearch} size="lg" className="h-12">
              <Search className="mr-2 h-5 w-5" />
              Search
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {selectedMeds.map((med) => (
              <Badge key={med.id} variant="secondary" className="pl-3 pr-1 py-1 text-base">
                {med.name}
                <button onClick={() => handleRemoveMed(med.id)} className="ml-2 rounded-full p-0.5 hover:bg-muted-foreground/20">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {!searched && (
         <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold font-headline mb-4">Your Health Toolkit</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <FeatureCard 
                icon={Building}
                title="Find Stores"
                description="Quickly locate pharmacies near you and check their opening hours and contact information."
              />
              <FeatureCard 
                icon={ClipboardList}
                title="Manage Prescriptions"
                description="Keep all your prescriptions organized in one place, with dosage and timing reminders."
              />
              <FeatureCard 
                icon={Stethoscope}
                title="Connect with Doctors"
                description="Browse profiles of top-rated specialists and find the right healthcare provider for your needs."
              />
            </div>
          </div>
          <Card className="relative overflow-hidden bg-primary/10">
            <CardContent className="p-6">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold font-headline text-primary">Stay on Track</h3>
                <p className="max-w-prose text-muted-foreground mt-2">
                  MediTrack Pro helps you manage your health journey with ease. Never miss a dose and always be informed.
                </p>
                <Button asChild className="mt-4" variant="outline">
                   <Link href="/prescriptions">View My Schedule</Link>
                </Button>
              </div>
              <HeartPulse className="absolute -right-8 -bottom-8 h-32 w-32 text-primary/10" />
            </CardContent>
          </Card>
         </div>
      )}

      {searched && searchResults.length === 0 && selectedMeds.length > 0 && (
        <Card>
          <CardContent className="p-6">
            <p className="text-center text-muted-foreground">No results found for the selected medication(s). Try a different search.</p>
          </CardContent>
        </Card>
      )}

      {searchResults.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold font-headline">Search Results</h2>
          {searchResults.map(({ store, available, unavailable, rating }) => (
             <Collapsible key={store.id} asChild className="group">
              <Card className="overflow-hidden transition-all">
                <div className="flex items-center gap-4 p-4">
                   <Image
                    src={store.logo}
                    alt={store.name}
                    width={64}
                    height={64}
                    className="rounded-lg border"
                    data-ai-hint="pharmacy logo"
                  />
                  <div className="flex-1 space-y-1">
                     <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="font-semibold text-lg">{store.name}</h3>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 text-sm text-amber-500">
                          <Star className="w-4 h-4 fill-current"/>
                          <span className="font-bold">{rating.toFixed(1)}</span>
                          <span className="text-muted-foreground text-xs">({Math.floor(Math.random() * 50 + 10)} reviews)</span>
                        </div>
                        <Badge
                          variant={store.isOpen ? 'default' : 'destructive'}
                          className={store.isOpen ? 'bg-green-600 text-primary-foreground' : ''}
                        >
                          {store.isOpen ? 'Open' : 'Closed'}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{store.distance}</p>
                    <p className="text-sm font-medium">
                      <span className="text-green-600">{available.length} of {selectedMeds.length} available</span>
                      , <span className="text-destructive">{unavailable.length} unavailable</span>
                    </p>
                  </div>
                   <div className="flex flex-col sm:flex-row gap-2 self-center">
                    <Button variant="secondary" size="sm">Place Order</Button>
                    <CollapsibleTrigger asChild>
                      <Button variant="outline" size="sm">
                        View
                        <ChevronDown className="h-4 w-4 ml-2 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                      </Button>
                    </CollapsibleTrigger>
                   </div>
                </div>

                <CollapsibleContent>
                  <div className="border-t bg-muted/50 p-4 space-y-4 animate-in fade-in-0 duration-500">
                    <div>
                      <h4 className="font-semibold mb-2">Store Information:</h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                           <MapPin className="h-4 w-4"/>
                           <span>{store.address}</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <Phone className="h-4 w-4"/>
                           <span>{store.phone}</span>
                        </div>
                         <div className="flex items-center gap-2">
                           <Mail className="h-4 w-4"/>
                           <span>{store.email}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Stock Details:</h4>
                      <ul className="space-y-1 text-sm list-inside">
                        {selectedMeds.map(med => {
                          const isAvailable = available.some(a => a.id === med.id);
                          return (
                            <li key={med.id} className={isAvailable ? "text-green-600" : "text-destructive"}>
                              {isAvailable ? '✓' : '✗'} {med.name} ({isAvailable ? 'Available' : 'Unavailable'})
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </div>
                </CollapsibleContent>
              </Card>
             </Collapsible>
          ))}
        </div>
      )}
    </div>
  );
}
