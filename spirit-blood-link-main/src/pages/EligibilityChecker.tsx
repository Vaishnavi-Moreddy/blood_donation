import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CheckCircle, XCircle, AlertTriangle, Stethoscope } from "lucide-react";

interface Result {
  eligible: boolean;
  reason: string;
  warnings: string[];
}

const EligibilityChecker = () => {
  const [form, setForm] = useState({ age: "", weight: "", gender: "", lastDonation: "", hasTattoo: "no", isPregnant: "no", hadSurgery: "no", hasInfection: "no" });
  const [result, setResult] = useState<Result | null>(null);

  const checkEligibility = () => {
    const age = Number(form.age);
    const weight = Number(form.weight);
    const warnings: string[] = [];
    let eligible = true;
    let reason = "";

    if (!form.age || !form.weight) { reason = "Please fill in age and weight."; setResult({ eligible: false, reason, warnings }); return; }
    if (age < 18) { eligible = false; reason = "You must be at least 18 years old to donate blood."; }
    else if (age > 65) { eligible = false; reason = "Donors above 65 years typically cannot donate. Consult your doctor."; }
    else if (weight < 45) { eligible = false; reason = "You must weigh at least 45 kg to donate blood safely."; }
    else if (form.isPregnant === "yes") { eligible = false; reason = "Pregnant or recently pregnant individuals cannot donate blood."; }
    else if (form.hasInfection === "yes") { eligible = false; reason = "Active infections disqualify you from donating. Please try again when recovered."; }

    if (eligible) {
      if (form.lastDonation) {
        const last = new Date(form.lastDonation);
        const now = new Date();
        const diffDays = (now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24);
        if (diffDays < 56) { eligible = false; reason = `You must wait at least 56 days between donations. ${Math.ceil(56 - diffDays)} days remaining.`; }
        else if (diffDays < 90) { warnings.push("Your last donation was less than 90 days ago. While eligible, longer gaps are healthier."); }
      }
    }

    if (eligible && form.hasTattoo === "yes") { warnings.push("If your tattoo is less than 6 months old, you may not be eligible. Please consult the donation center."); }
    if (eligible && form.hadSurgery === "yes") { warnings.push("Recent surgery may affect eligibility. The donation center will assess this during screening."); }
    if (eligible && !reason) { reason = "You appear to be eligible to donate blood! Schedule your appointment today."; }

    setResult({ eligible, reason, warnings });
  };

  return (
    <div className="container py-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent">
            <Stethoscope className="h-7 w-7 text-accent-foreground" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">Eligibility Checker</h1>
          <p className="mt-2 text-muted-foreground">Answer a few questions to check if you can donate blood.</p>
        </div>

        <Card className="shadow-card">
          <CardHeader><CardTitle className="font-display">Health Assessment</CardTitle></CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Age *</Label>
                <Input type="number" min="1" max="120" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} placeholder="25" />
              </div>
              <div className="space-y-2">
                <Label>Weight (kg) *</Label>
                <Input type="number" min="1" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} placeholder="65" />
              </div>
              <div className="space-y-2">
                <Label>Gender</Label>
                <Select value={form.gender} onValueChange={(v) => setForm({ ...form, gender: v })}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Last Donation Date</Label>
                <Input type="date" value={form.lastDonation} onChange={(e) => setForm({ ...form, lastDonation: e.target.value })} />
              </div>
            </div>

            <div className="space-y-4 rounded-lg border border-border p-4">
              <div className="space-y-2">
                <Label>Have you gotten a tattoo in the last 6 months?</Label>
                <RadioGroup value={form.hasTattoo} onValueChange={(v) => setForm({ ...form, hasTattoo: v })} className="flex gap-4">
                  <div className="flex items-center gap-2"><RadioGroupItem value="yes" id="tattoo-yes" /><Label htmlFor="tattoo-yes">Yes</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="no" id="tattoo-no" /><Label htmlFor="tattoo-no">No</Label></div>
                </RadioGroup>
              </div>
              <div className="space-y-2">
                <Label>Are you currently pregnant or were recently?</Label>
                <RadioGroup value={form.isPregnant} onValueChange={(v) => setForm({ ...form, isPregnant: v })} className="flex gap-4">
                  <div className="flex items-center gap-2"><RadioGroupItem value="yes" id="preg-yes" /><Label htmlFor="preg-yes">Yes</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="no" id="preg-no" /><Label htmlFor="preg-no">No</Label></div>
                </RadioGroup>
              </div>
              <div className="space-y-2">
                <Label>Have you had surgery in the last 6 months?</Label>
                <RadioGroup value={form.hadSurgery} onValueChange={(v) => setForm({ ...form, hadSurgery: v })} className="flex gap-4">
                  <div className="flex items-center gap-2"><RadioGroupItem value="yes" id="surg-yes" /><Label htmlFor="surg-yes">Yes</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="no" id="surg-no" /><Label htmlFor="surg-no">No</Label></div>
                </RadioGroup>
              </div>
              <div className="space-y-2">
                <Label>Do you currently have an active infection or fever?</Label>
                <RadioGroup value={form.hasInfection} onValueChange={(v) => setForm({ ...form, hasInfection: v })} className="flex gap-4">
                  <div className="flex items-center gap-2"><RadioGroupItem value="yes" id="inf-yes" /><Label htmlFor="inf-yes">Yes</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="no" id="inf-no" /><Label htmlFor="inf-no">No</Label></div>
                </RadioGroup>
              </div>
            </div>

            <Button variant="hero" size="lg" className="w-full" onClick={checkEligibility}>Check Eligibility</Button>

            {result && (
              <div className={`rounded-lg border p-5 ${result.eligible ? "border-green-200 bg-green-50" : "border-destructive/30 bg-destructive/5"}`}>
                <div className="flex items-start gap-3">
                  {result.eligible ? (
                    <CheckCircle className="h-6 w-6 shrink-0 text-green-600 mt-0.5" />
                  ) : (
                    <XCircle className="h-6 w-6 shrink-0 text-destructive mt-0.5" />
                  )}
                  <div>
                    <p className={`font-display font-bold text-lg ${result.eligible ? "text-green-700" : "text-destructive"}`}>
                      {result.eligible ? "You're Eligible!" : "Not Eligible"}
                    </p>
                    <p className="mt-1 text-sm text-foreground">{result.reason}</p>
                  </div>
                </div>
                {result.warnings.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {result.warnings.map((w, i) => (
                      <div key={i} className="flex items-start gap-2 rounded-md bg-yellow-50 border border-yellow-200 p-3">
                        <AlertTriangle className="h-4 w-4 shrink-0 text-yellow-600 mt-0.5" />
                        <p className="text-sm text-yellow-800">{w}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EligibilityChecker;
