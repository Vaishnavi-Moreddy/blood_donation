import { MapPin, Phone, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import BloodGroupBadge from "./BloodGroupBadge";

export interface Donor {
  id: string;
  name: string;
  bloodGroup: string;
  city: string;
  state: string;
  phone: string;
  lastDonation: string;
  available: boolean;
}

const DonorCard = ({ donor }: { donor: Donor }) => (
  <Card className="shadow-card transition-all hover:shadow-elevated hover:-translate-y-0.5">
    <CardContent className="flex items-center gap-4 p-5">
      <BloodGroupBadge group={donor.bloodGroup} size="lg" />
      <div className="flex-1 min-w-0">
        <h3 className="font-display font-semibold text-foreground truncate">{donor.name}</h3>
        <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{donor.city}, {donor.state}</span>
          <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />Last: {donor.lastDonation}</span>
        </div>
        <div className="mt-2">
          {donor.available ? (
            <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">Available</span>
          ) : (
            <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">Unavailable</span>
          )}
        </div>
      </div>
      <Button variant="hero-outline" size="sm" className="shrink-0">
        <Phone className="h-3.5 w-3.5 mr-1" /> Contact
      </Button>
    </CardContent>
  </Card>
);

export default DonorCard;
