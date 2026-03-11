import { Donor } from "@/components/DonorCard";

export const mockDonors: Donor[] = [
  { id: "1", name: "Rahul Sharma", bloodGroup: "O+", city: "Mumbai", state: "Maharashtra", phone: "+91 98765 43210", lastDonation: "2025-12-15", available: true },
  { id: "2", name: "Priya Patel", bloodGroup: "A+", city: "Delhi", state: "Delhi", phone: "+91 87654 32109", lastDonation: "2025-11-20", available: true },
  { id: "3", name: "Amit Kumar", bloodGroup: "B+", city: "Bangalore", state: "Karnataka", phone: "+91 76543 21098", lastDonation: "2026-01-05", available: false },
  { id: "4", name: "Sneha Reddy", bloodGroup: "AB-", city: "Hyderabad", state: "Telangana", phone: "+91 65432 10987", lastDonation: "2025-10-30", available: true },
  { id: "5", name: "Vikram Singh", bloodGroup: "O-", city: "Chennai", state: "Tamil Nadu", phone: "+91 54321 09876", lastDonation: "2026-02-10", available: true },
  { id: "6", name: "Ananya Das", bloodGroup: "A-", city: "Kolkata", state: "West Bengal", phone: "+91 43210 98765", lastDonation: "2025-09-25", available: true },
  { id: "7", name: "Karan Mehta", bloodGroup: "B-", city: "Pune", state: "Maharashtra", phone: "+91 32109 87654", lastDonation: "2026-01-18", available: false },
  { id: "8", name: "Divya Joshi", bloodGroup: "AB+", city: "Jaipur", state: "Rajasthan", phone: "+91 21098 76543", lastDonation: "2025-12-01", available: true },
];

export const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export const stats = [
  { label: "Registered Donors", value: "12,450+" },
  { label: "Lives Saved", value: "8,200+" },
  { label: "Blood Banks", value: "340+" },
  { label: "Cities Covered", value: "120+" },
];
