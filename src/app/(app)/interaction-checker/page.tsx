import InteractionForm from './interaction-form';

export default function InteractionCheckerPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Medication Interaction Checker</h1>
        <p className="text-muted-foreground">
          Use our AI-powered tool to analyze potential interactions between your medications.
        </p>
      </div>
      <InteractionForm />
    </div>
  );
}
