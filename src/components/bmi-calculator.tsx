"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { cn } from '@/lib/utils';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

const formSchema = z.object({
  height: z.coerce.number().positive({ message: 'Please enter a valid height.' }),
  weight: z.coerce.number().positive({ message: 'Please enter a valid weight.' }),
});

type BmiResult = {
  bmi: number;
  category: 'Underweight' | 'Normal' | 'Overweight' | 'Obese';
  interpretation: string;
};

export function BmiCalculator() {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [result, setResult] = useState<BmiResult | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      height: undefined,
      weight: undefined,
    },
  });

  function getBmiCategory(bmi: number): BmiResult {
    if (bmi < 18.5) {
      return {
        bmi,
        category: 'Underweight',
        interpretation: 'Your BMI suggests you are underweight. You may want to consult a healthcare provider.',
      };
    } else if (bmi >= 18.5 && bmi <= 24.9) {
      return {
        bmi,
        category: 'Normal',
        interpretation: 'Your BMI is in the normal weight range. Keep up the healthy habits!',
      };
    } else if (bmi >= 25 && bmi <= 29.9) {
      return {
        bmi,
        category: 'Overweight',
        interpretation: 'Your BMI suggests you are in the overweight range. A healthier diet and exercise might be beneficial.',
      };
    } else {
      return {
        bmi,
        category: 'Obese',
        interpretation: 'Your BMI falls into the obese range. It is recommended to consult a healthcare provider for advice.',
      };
    }
  }

  function onSubmit(data: z.infer<typeof formSchema>) {
    let { height, weight } = data;
    let bmiValue;

    if (unit === 'imperial') {
      // Calculation for Imperial: BMI = (weight in lbs / (height in inches)^2) * 703
      bmiValue = (weight / (height * height)) * 703;
    } else {
      // Calculation for Metric: BMI = weight in kg / (height in m)^2
      const heightInMeters = height / 100;
      bmiValue = weight / (heightInMeters * heightInMeters);
    }
    
    setResult(getBmiCategory(bmiValue));
  }

  const handleUnitChange = (value: string) => {
    setUnit(value as 'metric' | 'imperial');
    form.reset();
    setResult(null);
  };
  
  const resultCardStyles = {
    'Underweight': 'bg-warning/10 border-warning/20 text-warning-foreground',
    'Normal': 'bg-accent/10 border-accent/20 text-accent-foreground/80',
    'Overweight': 'bg-warning/10 border-warning/20 text-warning-foreground',
    'Obese': 'bg-destructive/10 border-destructive/20 text-destructive',
  }

  const resultBadgeStyles = {
    'Underweight': 'bg-warning text-warning-foreground hover:bg-warning/80',
    'Normal': 'bg-accent text-accent-foreground hover:bg-accent/80',
    'Overweight': 'bg-warning text-warning-foreground hover:bg-warning/80',
    'Obese': 'bg-destructive text-destructive-foreground hover:bg-destructive/80',
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-headline">Enter Your Details</CardTitle>
        <CardDescription>Select units and enter your height and weight.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="metric" className="w-full" onValueChange={handleUnitChange}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="metric">Metric</TabsTrigger>
            <TabsTrigger value="imperial">Imperial</TabsTrigger>
          </TabsList>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="height"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Height ({unit === 'metric' ? 'cm' : 'inches'})</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder={unit === 'metric' ? 'e.g., 175' : 'e.g., 69'} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Weight ({unit === 'metric' ? 'kg' : 'pounds'})</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder={unit === 'metric' ? 'e.g., 70' : 'e.g., 154'} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" className="w-full">
                Calculate BMI
              </Button>
            </form>
          </Form>
        </Tabs>

        {result && (
          <Card className={cn("mt-6 transition-all", resultCardStyles[result.category])}>
            <CardHeader>
                <CardTitle className="flex items-center justify-between">
                    <span>Your BMI Result</span>
                    <Badge className={cn(resultBadgeStyles[result.category])}>{result.category}</Badge>
                </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-6xl font-bold tracking-tighter">
                {result.bmi.toFixed(1)}
              </p>
            </CardContent>
            <CardFooter>
                <p className="text-sm text-center w-full">{result.interpretation}</p>
            </CardFooter>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
