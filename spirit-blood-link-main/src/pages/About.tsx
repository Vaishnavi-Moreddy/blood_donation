import { Heart, Users, Building, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  { icon: Heart, title: "Compassion", desc: "We believe in the power of human kindness and the gift of life." },
  { icon: Users, title: "Community", desc: "Building a network of donors and recipients united by purpose." },
  { icon: Building, title: "Trust", desc: "Every donor is verified. Every request is handled with care." },
  { icon: Globe, title: "Accessibility", desc: "Making blood donation accessible to everyone, everywhere." },
];

const About = () => (
  <div className="container py-16">
    <div className="mx-auto max-w-3xl text-center mb-16">
      <h1 className="font-display text-4xl font-bold text-foreground md:text-5xl">About BloodLink</h1>
      <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
        BloodLink is a platform dedicated to bridging the gap between blood donors and those in need. 
        We make it easy to find donors, request blood, and track donations — all in one place.
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {values.map((v) => (
        <Card key={v.title} className="shadow-card text-center">
          <CardContent className="p-6">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
              <v.icon className="h-6 w-6 text-accent-foreground" />
            </div>
            <h3 className="font-display font-semibold text-foreground">{v.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
          </CardContent>
        </Card>
      ))}
    </div>

    <div className="mx-auto mt-16 max-w-3xl">
      <h2 className="font-display text-2xl font-bold text-foreground mb-6">Our Mission</h2>
      <p className="text-muted-foreground leading-relaxed">
        Every two seconds, someone needs blood. Yet, only about 3% of eligible donors actually donate. 
        BloodLink aims to change that by making the process seamless, transparent, and community-driven. 
        Whether you're a first-time donor or a regular contributor, we're here to make your journey meaningful.
      </p>
    </div>
  </div>
);

export default About;
