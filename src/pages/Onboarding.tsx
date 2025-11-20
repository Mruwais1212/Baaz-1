"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";
import { ArrowLeft, ArrowRight } from "lucide-react";

const skillsList = [
  { id: "software-development", label: "Software Development" },
  { id: "marketing", label: "Marketing & Sales" },
  { id: "product-management", label: "Product Management" },
  { id: "design-ux", label: "Design (UI/UX)" },
  { id: "finance-accounting", label: "Finance & Accounting" },
  { id: "legal", label: "Legal & Compliance" },
  { id: "hr-operations", label: "HR & Operations" },
];

const goalsList = [
    { id: "funding", label: "Secure Funding" },
    { id: "mentorship", label: "Find a Mentor/Consultant" },
    { id: "product-market-fit", label: "Achieve Product-Market Fit" },
    { id: "team-expansion", label: "Expand My Team" },
    { id: "market-expansion", label: "Expand to New Markets" },
];

const onboardingSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  location: z.string().min(2, { message: "Location is required." }),
  language: z.string().min(2, { message: "Language is required." }),
  companyName: z.string().min(2, { message: "Company name is required." }),
  businessStage: z.string({ required_error: "Please select a business stage." }),
  companySize: z.string({ required_error: "Please select a company size." }),
  industry: z.string().min(2, { message: "Industry is required." }),
  skills: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one skill.",
  }),
  goals: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one goal.",
  }),
  cv: z.any().optional(),
});

type OnboardingFormValues = z.infer<typeof onboardingSchema>;

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      fullName: "",
      location: "",
      language: "English",
      companyName: "",
      industry: "",
      skills: [],
      goals: [],
    },
  });

  const cvRef = form.register("cv");

  async function onSubmit(data: OnboardingFormValues) {
    toast({
      title: "Onboarding Complete!",
      description: "Generating your personalized journey...",
    });
    console.log("Submitting onboarding data:", data);

    // This is a placeholder for the actual API call.
    // In a real application, you would use FormData to send the file
    // and other data to your backend endpoint, like /api/onboarding.
    // For now, we'll simulate a delay and then navigate to the dashboard.
    
    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  }

  const nextStep = async () => {
    let fields: (keyof OnboardingFormValues)[] = [];
    if (step === 0) fields = ["fullName", "location", "language"];
    if (step === 1) fields = ["companyName", "businessStage", "companySize", "industry"];
    if (step === 2) fields = ["skills"];
    
    const isValid = await form.trigger(fields);
    if (isValid) setStep((s) => s + 1);
  };

  const prevStep = () => setStep((s) => s - 1);

  const progress = ((step + 1) / 4) * 100;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Welcome to Baaz!</CardTitle>
          <CardDescription>Let's personalize your journey. Complete these steps.</CardDescription>
          <Progress value={progress} className="mt-4" />
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {step === 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Personal Details</h3>
                  <FormField control={form.control} name="fullName" render={({ field }) => (
                    <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="e.g. Jane Doe" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="location" render={({ field }) => (
                    <FormItem><FormLabel>Location</FormLabel><FormControl><Input placeholder="e.g. Riyadh, Saudi Arabia" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="language" render={({ field }) => (
                    <FormItem><FormLabel>Preferred Language</FormLabel><FormControl><Input placeholder="e.g. Arabic" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Business Details</h3>
                  <FormField control={form.control} name="companyName" render={({ field }) => (
                    <FormItem><FormLabel>Company Name</FormLabel><FormControl><Input placeholder="e.g. Baaz Inc." {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="businessStage" render={({ field }) => (
                    <FormItem><FormLabel>Business Stage</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select your business stage" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="idea">Idea Stage</SelectItem>
                          <SelectItem value="mvp">MVP/Prototype</SelectItem>
                          <SelectItem value="early-traction">Early Traction</SelectItem>
                          <SelectItem value="growth">Growth Stage</SelectItem>
                          <SelectItem value="scale">Scaling</SelectItem>
                        </SelectContent>
                      </Select><FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="companySize" render={({ field }) => (
                    <FormItem><FormLabel>Company Size</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select your company size" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="1-5">1-5 employees</SelectItem>
                          <SelectItem value="6-20">6-20 employees</SelectItem>
                          <SelectItem value="21-50">21-50 employees</SelectItem>
                          <SelectItem value="51-200">51-200 employees</SelectItem>
                          <SelectItem value="200+">200+ employees</SelectItem>
                        </SelectContent>
                      </Select><FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="industry" render={({ field }) => (
                    <FormItem><FormLabel>Industry</FormLabel><FormControl><Input placeholder="e.g. Fintech" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <FormField control={form.control} name="skills" render={() => (
                    <FormItem>
                      <div className="mb-4"><FormLabel className="text-lg font-semibold">Your Skills</FormLabel><FormDescription>Select your primary areas of expertise.</FormDescription></div>
                      {skillsList.map((item) => (
                        <FormField key={item.id} control={form.control} name="skills" render={({ field }) => (
                          <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox checked={field.value?.includes(item.id)} onCheckedChange={(checked) => {
                                return checked ? field.onChange([...field.value, item.id]) : field.onChange(field.value?.filter((value) => value !== item.id));
                              }} />
                            </FormControl>
                            <FormLabel className="font-normal">{item.label}</FormLabel>
                          </FormItem>
                        )} />
                      ))}
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <FormField control={form.control} name="goals" render={() => (
                    <FormItem>
                      <div className="mb-4"><FormLabel className="text-lg font-semibold">Your Goals</FormLabel><FormDescription>What do you want to achieve with Baaz?</FormDescription></div>
                      {goalsList.map((item) => (
                        <FormField key={item.id} control={form.control} name="goals" render={({ field }) => (
                          <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox checked={field.value?.includes(item.id)} onCheckedChange={(checked) => {
                                return checked ? field.onChange([...field.value, item.id]) : field.onChange(field.value?.filter((value) => value !== item.id));
                              }} />
                            </FormControl>
                            <FormLabel className="font-normal">{item.label}</FormLabel>
                          </FormItem>
                        )} />
                      ))}
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="cv" render={() => (
                    <FormItem>
                      <FormLabel>Upload CV (Optional)</FormLabel>
                      <FormControl><Input type="file" accept=".pdf,.doc,.docx" {...cvRef} /></FormControl>
                      <FormDescription>Your CV helps us find the best mentors for you.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              )}

              <div className="flex justify-between">
                {step > 0 && <Button type="button" variant="outline" onClick={prevStep}><ArrowLeft className="mr-2 h-4 w-4" /> Back</Button>}
                {step < 3 && <Button type="button" onClick={nextStep}>Next <ArrowRight className="ml-2 h-4 w-4" /></Button>}
                {step === 3 && <Button type="submit">Finish & Get My Plan</Button>}
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}