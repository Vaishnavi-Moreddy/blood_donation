import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border bg-secondary/50">
    <div className="container py-12">
      <div className="grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Heart className="h-4 w-4 text-primary-foreground" fill="currentColor" />
            </div>
            <span className="font-display text-lg font-bold">Blood<span className="text-primary">Link</span></span>
          </div>
          <p className="text-sm text-muted-foreground">Connecting donors with those in need. Every drop counts.</p>
        </div>
        <div>
          <h4 className="mb-3 font-display font-semibold text-foreground">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/search" className="hover:text-primary transition-colors">Find Donors</Link>
            <Link to="/request" className="hover:text-primary transition-colors">Request Blood</Link>
            <Link to="/about" className="hover:text-primary transition-colors">About Us</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-display font-semibold text-foreground">Blood Groups</h4>
          <div className="flex flex-wrap gap-2">
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
              <span key={bg} className="rounded-md bg-accent px-2 py-1 text-xs font-medium text-accent-foreground">{bg}</span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-display font-semibold text-foreground">Emergency</h4>
          <p className="text-sm text-muted-foreground mb-2">Need blood urgently?</p>
          <Link to="/request" className="text-sm font-semibold text-primary hover:underline">Submit Emergency Request →</Link>
        </div>
      </div>
      <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} BloodLink. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
