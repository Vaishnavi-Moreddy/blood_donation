import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Droplets, Heart, Calendar, MapPin, Activity, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import BloodGroupBadge from "@/components/BloodGroupBadge";

const donationHistory = [
  { date: "2025-12-15", hospital: "City Hospital, Mumbai", units: 1, status: "Completed" },
  { date: "2025-09-20", hospital: "Apollo Hospital, Delhi", units: 1, status: "Completed" },
  { date: "2025-06-10", hospital: "Red Cross Blood Bank", units: 1, status: "Completed" },
];

const Dashboard = () => (
  <div className="container py-10">
    <div className="mb-8 flex items-center justify-between">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground">Donor Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Welcome back, Rahul!</p>
      </div>
      <BloodGroupBadge group="O+" size="lg" />
    </div>

    {/* Stats */}
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
      {[
        { icon: Droplets, label: "Total Donations", value: "3", color: "text-primary" },
        { icon: Heart, label: "Lives Saved", value: "9", color: "text-primary" },
        { icon: Calendar, label: "Next Eligible", value: "Mar 15, 2026", color: "text-foreground" },
        { icon: Activity, label: "Status", value: "Available", color: "text-green-600" },
      ].map((s) => (
        <Card key={s.label} className="shadow-card">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent">
              <s.icon className="h-5 w-5 text-accent-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className={`font-display text-lg font-bold ${s.color}`}>{s.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>

    <div className="grid gap-6 lg:grid-cols-3">
      {/* Donation History */}
      <Card className="shadow-card lg:col-span-2">
        <CardHeader>
          <CardTitle className="font-display">Donation History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {donationHistory.map((d, i) => (
              <div key={i} className="flex items-center gap-4 rounded-lg border border-border p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                  <Clock className="h-5 w-5 text-accent-foreground" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{d.hospital}</p>
                  <p className="text-sm text-muted-foreground">{d.date} · {d.units} unit</p>
                </div>
                <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">{d.status}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="font-display">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Link to="/request">
            <Button variant="hero" className="w-full"><Droplets className="mr-2 h-4 w-4" />Request Blood</Button>
          </Link>
          <Link to="/search">
            <Button variant="hero-outline" className="w-full"><MapPin className="mr-2 h-4 w-4" />Find Nearby Donors</Button>
          </Link>
          <Button variant="secondary" className="w-full">Update Availability</Button>
          <Button variant="secondary" className="w-full">Edit Profile</Button>
        </CardContent>
      </Card>
    </div>
  </div>
);

export default Dashboard;
