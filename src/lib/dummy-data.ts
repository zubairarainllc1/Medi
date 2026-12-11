import { PlaceHolderImages } from './placeholder-images';

export type Medication = {
  id: string;
  name: string;
  description: string;
};

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
};

export type Prescription = {
  id: string;
  medication: Medication;
  doctor: Doctor;
  dosage: string;
  frequency: string;
  duration: string;
  timings: string[];
  nextDose: Date;
};

export type Store = {
  id: string;
  name: string;
  address: string;
  distance: string;
  isOpen: boolean;
  logo: string;
  phone: string;
  email: string;
  medicines: { medicationId: string; stock: 'In Stock' | 'Low Stock' | 'Out of Stock'; price: number }[];
  timings: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
};

export const medications: Medication[] = [
  { id: 'med1', name: 'Paracetamol', description: 'For pain and fever relief.' },
  { id: 'med2', name: 'Amoxicillin', description: 'Antibiotic for bacterial infections.' },
  { id: 'med3', name: 'Metformin', description: 'For type 2 diabetes management.' },
  { id: 'med4', name: 'Lisinopril', description: 'For high blood pressure.' },
  { id: 'med5', name: 'Atorvastatin', description: 'To lower cholesterol.' },
  { id: 'med6', name: 'Panadol', description: 'For pain and fever relief.' },
];

export const doctors: Doctor[] = [
  { id: 'doc1', name: 'Dr. Emily Carter', specialty: 'Cardiologist', avatar: PlaceHolderImages.find(img => img.id === 'doctor-1')?.imageUrl || '' },
  { id: 'doc2', name: 'Dr. Ben Adams', specialty: 'Pediatrician', avatar: PlaceHolderImages.find(img => img.id === 'doctor-2')?.imageUrl || '' },
  { id: 'doc3', name: 'Dr. Olivia Garcia', specialty: 'Dermatologist', avatar: PlaceHolderImages.find(img => img.id === 'doctor-3')?.imageUrl || '' },
  { id: 'doc4', name: 'Dr. David Chen', specialty: 'Neurologist', avatar: PlaceHolderImages.find(img => img.id === 'doctor-4')?.imageUrl || '' },
];

export const prescriptions: Prescription[] = [
  {
    id: 'pres1',
    medication: medications[0],
    doctor: doctors[0],
    dosage: '500mg',
    frequency: 'Twice a day',
    duration: 'As needed',
    timings: ['9:00 AM', '9:00 PM'],
    nextDose: new Date(new Date().getTime() + 2 * 60 * 60 * 1000), // 2 hours from now
  },
  {
    id: 'pres2',
    medication: medications[3],
    doctor: doctors[0],
    dosage: '10mg',
    frequency: 'Once a day',
    duration: 'Ongoing',
    timings: ['8:00 AM'],
    nextDose: new Date(new Date().getTime() + 4 * 60 * 60 * 1000),
  },
  {
    id: 'pres3',
    medication: medications[4],
    doctor: doctors[3],
    dosage: '20mg',
    frequency: 'Once a day',
    duration: '6 months',
    timings: ['8:00 PM'],
    nextDose: new Date(new Date().getTime() + 10 * 60 * 60 * 1000),
  },
];

export const stores: Store[] = [
    {
        id: 'store1',
        name: 'Wellness Pharmacy',
        address: '123 Health St, Medville',
        distance: '0.5 miles away',
        isOpen: true,
        phone: '555-123-4567',
        email: 'contact@wellness.com',
        logo: PlaceHolderImages.find(img => img.id === 'store-1')?.imageUrl || '',
        timings: {
          monday: '9am - 8pm',
          tuesday: '9am - 8pm',
          wednesday: '9am - 8pm',
          thursday: '9am - 8pm',
          friday: '9am - 8pm',
          saturday: '10am - 6pm',
          sunday: 'Closed',
        },
        medicines: [
            { medicationId: 'med1', stock: 'In Stock', price: 5.99 },
            { medicationId: 'med2', stock: 'Low Stock', price: 15.50 },
            { medicationId: 'med4', stock: 'In Stock', price: 12.00 },
            { medicationId: 'med6', stock: 'In Stock', price: 4.99 },
        ],
    },
    {
        id: 'store2',
        name: 'HealthFirst Drugs',
        address: '456 Cure Ave, Wellburg',
        distance: '1.2 miles away',
        isOpen: false,
        phone: '555-987-6543',
        email: 'support@healthfirst.com',
        logo: PlaceHolderImages.find(img => img.id === 'store-2')?.imageUrl || '',
        timings: {
          monday: '8am - 9pm',
          tuesday: '8am - 9pm',
          wednesday: '8am - 9pm',
          thursday: '8am - 9pm',
          friday: '8am - 9pm',
          saturday: '9am - 7pm',
          sunday: '10am - 5pm',
        },
        medicines: [
            { medicationId: 'med1', stock: 'In Stock', price: 5.49 },
            { medicationId: 'med3', stock: 'Out of Stock', price: 25.00 },
            { medicationId: 'med5', stock: 'In Stock', price: 30.75 },
        ],
    },
    {
        id: 'store3',
        name: 'CityMed Pharmacy',
        address: '789 Remedy Ln, Healton',
        distance: '2.5 miles away',
        isOpen: true,
        phone: '555-234-5678',
        email: 'info@citymed.com',
        logo: PlaceHolderImages.find(img => img.id === 'store-3')?.imageUrl || '',
        timings: {
          monday: '24 Hours',
          tuesday: '24 Hours',
          wednesday: '24 Hours',
          thursday: '24 Hours',
          friday: '24 Hours',
          saturday: '24 Hours',
          sunday: '24 Hours',
        },
        medicines: [
            { medicationId: 'med1', stock: 'Low Stock', price: 6.20 },
            { medicationId: 'med2', stock: 'In Stock', price: 14.99 },
            { medicationId: 'med4', stock: 'In Stock', price: 11.50 },
            { medicationId: 'med5', stock: 'Out of Stock', price: 32.00 },
            { medicationId: 'med6', stock: 'Low Stock', price: 5.20 },
        ],
    },
    {
        id: 'store4',
        name: 'Community Care Rx',
        address: '101 Pulse Rd, Townsville',
        distance: '3.1 miles away',
        isOpen: true,
        phone: '555-345-6789',
        email: 'care@communityrx.com',
        logo: PlaceHolderImages.find(img => img.id === 'store-4')?.imageUrl || '',
        timings: {
          monday: '9am - 7pm',
          tuesday: '9am - 7pm',
          wednesday: '9am - 7pm',
          thursday: '9am - 7pm',
          friday: '9am - 7pm',
          saturday: '10am - 4pm',
          sunday: 'Closed',
        },
        medicines: [
            { medicationId: 'med1', stock: 'In Stock', price: 5.80 },
            { medicationId: 'med2', stock: 'In Stock', price: 15.00 },
            { medicationId: 'med3', stock: 'In Stock', price: 24.50 },
            { medicationId: 'med4', stock: 'Low Stock', price: 12.25 },
            { medicationId: 'med5', stock: 'In Stock', price: 31.00 },
        ],
    },
];
