import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { bloodGroups } from "@/data/mockData";
import { toast } from "sonner";
import { Heart, CheckCircle } from "lucide-react";

const DonateBlood = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    fullName: "", age: "", gender: "", bloodGroup: "", phone: "", email: "",
    weight: "", lastDonation: "", hasDiseases: false, onMedication: false,
    hospital: "", preferredDate: "", notes: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const nextStep = () => {
    if (step === 1 && (!form.fullName || !form.age || !form.bloodGroup || !form.phone)) {
      toast.error("Please fill all required fields.");
      return;
    }
    if (step === 2 && (!form.weight || Number(form.weight) < 45)) {
      toast.error("You must weigh at least 45kg to donate blood.");
      return;
    }
    if (step === 2 && Number(form.age) < 18) {
      toast.error("You must be at least 18 years old to donate.");
      return;
    }
    setStep(step + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) { toast.error("Please agree to the terms."); return; }
    if (!form.hospital || !form.preferredDate) { toast.error("Please select hospital and date."); return; }
    setSubmitted(true);
    toast.success("Donation appointment booked successfully!");
  };

  if (submitted) {
    return (
      <div className="container py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 mb-6">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="font-display text-3xl font-bold text-foreground">Appointment Booked!</h1>
        <p className="mt-3 text-muted-foreground max-w-md mx-auto">
          Thank you, {form.fullName}! Your blood donation appointment is confirmed for {form.preferredDate} at {form.hospital}.
        </p>
        <div className="mt-6 mx-auto max-w-sm rounded-lg border border-border bg-card p-4 text-left">
          <p className="text-sm text-muted-foreground">Reference ID</p>
          <p className="font-display font-bold text-foreground">BL-{Date.now().toString().slice(-8)}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <div><span className="text-muted-foreground">Blood Group:</span> <span className="font-medium">{form.bloodGroup}</span></div>
            <div><span className="text-muted-foreground">Date:</span> <span className="font-medium">{form.preferredDate}</span></div>
          </div>
        </div>
        <Button variant="hero" className="mt-6" onClick={() => { setSubmitted(false); setStep(1); setForm({ fullName: "", age: "", gender: "", bloodGroup: "", phone: "", email: "", weight: "", lastDonation: "", hasDiseases: false, onMedication: false, hospital: "", preferredDate: "", notes: "" }); setAgreed(false); }}>
          Book Another Appointment
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent">
            <Heart className="h-7 w-7 text-accent-foreground" fill="currentColor" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">Donate Blood</h1>
          <p className="mt-2 text-muted-foreground">Complete the form to schedule your donation.</p>
        </div>

        {/* Progress */}
        <div className="mb-8 flex items-center justify-center gap-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition-colors ${step >= s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                {s}
              </div>
              {s < 3 && <div className={`h-0.5 w-12 rounded ${step > s ? "bg-primary" : "bg-muted"}`} />}
            </div>
          ))}
        </div>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="font-display">
              {step === 1 && "Personal Information"}
              {step === 2 && "Health Screening"}
              {step === 3 && "Schedule Appointment"}
            </CardTitle>
            <CardDescription>
              {step === 1 && "Step 1 of 3 — Tell us about yourself"}
              {step === 2 && "Step 2 of 3 — Quick health check"}
              {step === 3 && "Step 3 of 3 — Pick a time and place"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Full Name *</Label>
                      <Input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <Label>Age *</Label>
                      <Input type="number" min="1" max="100" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} placeholder="25" />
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
                      <Label>Blood Group *</Label>
                      <Select value={form.bloodGroup} onValueChange={(v) => setForm({ ...form, bloodGroup: v })}>
                        <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                        <SelectContent>{bloodGroups.map((bg) => <SelectItem key={bg} value={bg}>{bg}</SelectItem>)}</SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Phone *</Label>
                      <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" />
                    </div>
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                    </div>
                  </div>
                  <Button type="button" variant="hero" size="lg" className="w-full" onClick={nextStep}>Continue</Button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Weight (kg) *</Label>
                      <Input type="number" min="1" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} placeholder="65" />
                      <p className="text-xs text-muted-foreground">Minimum 45 kg required</p>
                    </div>
                    <div className="space-y-2">
                      <Label>Last Donation Date</Label>
                      <Input type="date" value={form.lastDonation} onChange={(e) => setForm({ ...form, lastDonation: e.target.value })} />
                      <p className="text-xs text-muted-foreground">Leave empty if first time</p>
                    </div>
                  </div>
                  <div className="space-y-3 rounded-lg border border-border p-4">
                    <div className="flex items-center gap-3">
                      <Checkbox checked={form.hasDiseases} onCheckedChange={(v) => setForm({ ...form, hasDiseases: v as boolean })} id="diseases" />
                      <Label htmlFor="diseases" className="text-sm cursor-pointer">I have or had any chronic diseases (diabetes, heart disease, hepatitis, HIV, etc.)</Label>
                    </div>
                    <div className="flex items-center gap-3">
                      <Checkbox checked={form.onMedication} onCheckedChange={(v) => setForm({ ...form, onMedication: v as boolean })} id="medication" />
                      <Label htmlFor="medication" className="text-sm cursor-pointer">I am currently on medication</Label>
                    </div>
                  </div>
                  {form.hasDiseases && (
                    <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
                      ⚠️ Donors with certain chronic conditions may not be eligible. Our team will review your application.
                    </div>
                  )}
                  <div className="flex gap-3">
                    <Button type="button" variant="outline" size="lg" className="flex-1" onClick={() => setStep(1)}>Back</Button>
                    <Button type="button" variant="hero" size="lg" className="flex-1" onClick={nextStep}>Continue</Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Preferred Hospital *</Label>
                      <Select value={form.hospital} onValueChange={(v) => setForm({ ...form, hospital: v })}>
                        <SelectTrigger><SelectValue placeholder="Select hospital" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="City Hospital, Mumbai">City Hospital, Mumbai</SelectItem>
                          <SelectItem value="Apollo Hospital, Delhi">Apollo Hospital, Delhi</SelectItem>
                          <SelectItem value="Red Cross Blood Bank, Bangalore">Red Cross Blood Bank, Bangalore</SelectItem>
                          <SelectItem value="AIIMS Blood Bank, Delhi">AIIMS Blood Bank, Delhi</SelectItem>
                          <SelectItem value="Lilavati Hospital, Mumbai">Lilavati Hospital, Mumbai</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Preferred Date *</Label>
                      <Input type="date" value={form.preferredDate} onChange={(e) => setForm({ ...form, preferredDate: e.target.value })} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Additional Notes</Label>
                    <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Any preferences or special requirements..." rows={3} />
                  </div>
                  <div className="flex items-center gap-3 rounded-lg border border-border p-4">
                    <Checkbox checked={agreed} onCheckedChange={(v) => setAgreed(v as boolean)} id="terms" />
                    <Label htmlFor="terms" className="text-sm cursor-pointer">I confirm that the information provided is accurate and I consent to blood donation screening.</Label>
                  </div>
                  <div className="flex gap-3">
                    <Button type="button" variant="outline" size="lg" className="flex-1" onClick={() => setStep(2)}>Back</Button>
                    <Button type="submit" variant="hero" size="lg" className="flex-1">Book Appointment</Button>
                  </div>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DonateBlood;
