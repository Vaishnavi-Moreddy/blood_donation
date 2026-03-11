import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Search, Droplets, Activity, Shield, Users } from "lucide-react";
import { stats } from "@/data/mockData";

const features = [
  { icon: Search, title: "Find Donors", desc: "Search donors by blood group and location instantly." },
  { icon: Droplets, title: "Request Blood", desc: "Submit urgent or regular blood requests with ease." },
  { icon: Activity, title: "Track Donations", desc: "Monitor your donation history and eligibility." },
  { icon: Shield, title: "Verified Donors", desc: "All donors are verified for safety and trust." },
  { icon: Users, title: "Hospital Network", desc: "Connected with 340+ blood banks across India." },
  { icon: Heart, title: "Save Lives", desc: "Every donation can save up to three lives." },
];

const Home = () => (
  <div className="flex flex-col">
    {/* Hero */}
    <section className="relative overflow-hidden bg-hero-gradient py-24 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
      <div className="container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm text-primary-foreground">
            <Heart className="h-4 w-4" fill="currentColor" /> Donate Blood, Save Lives
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-primary-foreground md:text-6xl lg:text-7xl">
            Every Drop <br className="hidden sm:block" />Counts
          </h1>
          <p className="mt-6 text-lg text-primary-foreground/80 md:text-xl">
            Connect with blood donors in your area. Request blood, donate, and help save lives through our trusted network.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/search">
              <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-display font-semibold px-8">
                <Search className="mr-2 h-5 w-5" /> Find Donors
              </Button>
            </Link>
            <Link to="/register">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-display font-semibold px-8">
                Become a Donor
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="border-b border-border bg-background py-12">
      <div className="container">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-3xl font-extrabold text-primary md:text-4xl">{s.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Features */}
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center mb-14">
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">How BloodLink Works</h2>
          <p className="mt-4 text-muted-foreground">A simple, fast, and reliable way to connect blood donors with recipients.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} className="shadow-card transition-all hover:shadow-elevated hover:-translate-y-0.5">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
                  <f.icon className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-hero-gradient py-16">
      <div className="container text-center">
        <h2 className="font-display text-3xl font-bold text-primary-foreground md:text-4xl">Ready to Save a Life?</h2>
        <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">Join thousands of donors making a difference every day. Register now and be someone's hero.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/register">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-display font-semibold px-8">
              Register as Donor
            </Button>
          </Link>
          <Link to="/request">
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-display font-semibold px-8">
              Request Blood
            </Button>
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default Home;
