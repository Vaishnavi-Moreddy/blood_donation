import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { bloodGroups } from "@/data/mockData";
import { toast } from "sonner";
import { Droplets } from "lucide-react";

const RequestBlood = () => {
  const [form, setForm] = useState({
    patientName: "", bloodGroup: "", unitsRequired: "1", hospitalName: "", city: "", contactNumber: "", urgencyLevel: "normal",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.patientName || !form.bloodGroup || !form.hospitalName || !form.city || !form.contactNumber) {
      toast.error("Please fill all required fields.");
      return;
    }
    toast.success("Blood request submitted successfully! We'll notify matching donors.");
    setForm({ patientName: "", bloodGroup: "", unitsRequired: "1", hospitalName: "", city: "", contactNumber: "", urgencyLevel: "normal" });
  };

  return (
    <div className="container py-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent">
            <Droplets className="h-7 w-7 text-accent-foreground" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">Request Blood</h1>
          <p className="mt-2 text-muted-foreground">Fill in the details below to submit a blood request.</p>
        </div>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="font-display">Patient Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="patientName">Patient Name *</Label>
                  <Input id="patientName" value={form.patientName} onChange={(e) => setForm({ ...form, patientName: e.target.value })} placeholder="Full name" />
                </div>
                <div className="space-y-2">
                  <Label>Blood Group *</Label>
                  <Select value={form.bloodGroup} onValueChange={(v) => setForm({ ...form, bloodGroup: v })}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      {bloodGroups.map((bg) => <SelectItem key={bg} value={bg}>{bg}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="units">Units Required *</Label>
                  <Input id="units" type="number" min="1" max="10" value={form.unitsRequired} onChange={(e) => setForm({ ...form, unitsRequired: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Urgency Level</Label>
                  <Select value={form.urgencyLevel} onValueChange={(v) => setForm({ ...form, urgencyLevel: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hospital">Hospital Name *</Label>
                  <Input id="hospital" value={form.hospitalName} onChange={(e) => setForm({ ...form, hospitalName: e.target.value })} placeholder="Hospital name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Input id="city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="City" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact">Contact Number *</Label>
                <Input id="contact" value={form.contactNumber} onChange={(e) => setForm({ ...form, contactNumber: e.target.value })} placeholder="+91 XXXXX XXXXX" />
              </div>
              <Button type="submit" variant="hero" size="lg" className="w-full">
                Submit Blood Request
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RequestBlood;
