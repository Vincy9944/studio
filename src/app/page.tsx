import { BmiCalculator } from '@/components/bmi-calculator';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-8">
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground tracking-tight">
              WeightWise
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Calculate your Body Mass Index (BMI) quickly and easily.
            </p>
        </div>
        <BmiCalculator />
      </div>
    </main>
  );
}
