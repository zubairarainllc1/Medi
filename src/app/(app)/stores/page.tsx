'use client';

import { Input } from '@/components/ui/input';
import { stores } from '@/lib/dummy-data';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';
import { ChevronDown, Mail, Phone, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function StoresPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Find a Store</h1>
        <p className="text-muted-foreground">
          Browse nearby stores and their information.
        </p>
      </div>
      <div className="sticky top-0 z-10 -mx-4 border-b bg-background/95 px-4 py-4 backdrop-blur-sm md:-mx-6 md:px-6">
        <Input placeholder="Search for a store or location..." className="max-w-md" />
      </div>
      <div className="space-y-4">
        {stores.map((store) => (
          <Collapsible key={store.id} asChild className="group">
            <Card className="overflow-hidden transition-all">
              <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <Image
                  src={store.logo}
                  alt={store.name}
                  width={80}
                  height={80}
                  className="h-20 w-20 rounded-lg border object-cover"
                  data-ai-hint="pharmacy logo"
                />
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{store.name}</CardTitle>
                    <Badge
                      variant={store.isOpen ? 'default' : 'destructive'}
                      className={cn(
                        'text-xs',
                        store.isOpen ? 'bg-green-600 text-primary-foreground' : ''
                      )}
                    >
                      {store.isOpen ? 'Open' : 'Closed'}
                    </Badge>
                  </div>

                  <CardDescription className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span>{store.address}</span>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                       <Mail className="h-4 w-4" />
                      <span>{store.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>{store.phone}</span>
                    </div>
                  </CardDescription>
                </div>
                <CollapsibleTrigger asChild>
                  <Button variant="outline" size="sm" className="mt-2 shrink-0 sm:mt-0">
                    View More
                    <ChevronDown className="ml-2 h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                  </Button>
                </CollapsibleTrigger>
              </div>

              <CollapsibleContent>
                <div className="space-y-4 border-t bg-muted/50 p-4">
                  <div>
                    <h4 className="mb-3 flex items-center font-semibold">
                      <Clock className="mr-2 h-4 w-4" />
                      Opening Hours
                    </h4>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      {Object.entries(store.timings).map(([day, time]) => (
                        <div key={day} className="flex justify-between rounded-md bg-background/50 p-2">
                          <span className="font-medium capitalize">{day}</span>
                          <span className="font-mono">{time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CollapsibleContent>
            </Card>
          </Collapsible>
        ))}
      </div>
    </div>
  );
}
