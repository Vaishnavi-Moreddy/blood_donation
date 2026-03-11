import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Users, Droplets, Activity, Building, Search, Trash2, Shield } from "lucide-react";
import { toast } from "sonner";

const initialUsers = [
  { id: "u1", name: "Rahul Sharma", email: "rahul@example.com", role: "donor", bloodGroup: "O+", city: "Mumbai", status: "active" },
  { id: "u2", name: "Priya Patel", email: "priya@example.com", role: "donor", bloodGroup: "A+", city: "Delhi", status: "active" },
  { id: "u3", name: "City Hospital", email: "admin@cityhospital.in", role: "hospital", bloodGroup: "-", city: "Mumbai", status: "active" },
  { id: "u4", name: "Sneha Reddy", email: "sneha@example.com", role: "recipient", bloodGroup: "AB-", city: "Hyderabad", status: "active" },
  { id: "u5", name: "Vikram Singh", email: "vikram@example.com", role: "donor", bloodGroup: "O-", city: "Chennai", status: "suspended" },
  { id: "u6", name: "Apollo Hospital", email: "admin@apollo.in", role: "hospital", bloodGroup: "-", city: "Delhi", status: "active" },
];

const initialRequests = [
  { id: "r1", patient: "Anil Mehta", bloodGroup: "B+", units: 2, hospital: "City Hospital", urgency: "critical", status: "pending" },
  { id: "r2", patient: "Sunita Devi", bloodGroup: "O-", units: 1, hospital: "AIIMS", urgency: "urgent", status: "approved" },
  { id: "r3", patient: "Ravi Kumar", bloodGroup: "A+", units: 3, hospital: "Apollo Hospital", urgency: "normal", status: "pending" },
  { id: "r4", patient: "Lakshmi Iyer", bloodGroup: "AB+", units: 1, hospital: "Lilavati Hospital", urgency: "urgent", status: "fulfilled" },
];

const AdminDashboard = () => {
  const [users, setUsers] = useState(initialUsers);
  const [requests, setRequests] = useState(initialRequests);
  const [userSearch, setUserSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filteredUsers = users.filter((u) => {
    const searchMatch = u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.email.toLowerCase().includes(userSearch.toLowerCase());
    const roleMatch = roleFilter === "all" || u.role === roleFilter;
    return searchMatch && roleMatch;
  });

  const toggleUserStatus = (id: string) => {
    setUsers(users.map((u) => u.id === id ? { ...u, status: u.status === "active" ? "suspended" : "active" } : u));
    toast.success("User status updated.");
  };

  const deleteUser = (id: string) => {
    setUsers(users.filter((u) => u.id !== id));
    toast.success("User removed.");
  };

  const updateRequestStatus = (id: string, status: string) => {
    setRequests(requests.map((r) => r.id === id ? { ...r, status } : r));
    toast.success(`Request ${status}.`);
  };

  const statCards = [
    { icon: Users, label: "Total Users", value: users.length, color: "text-primary" },
    { icon: Droplets, label: "Blood Requests", value: requests.length, color: "text-primary" },
    { icon: Activity, label: "Donations Today", value: 14, color: "text-foreground" },
    { icon: Building, label: "Hospitals", value: users.filter((u) => u.role === "hospital").length, color: "text-foreground" },
  ];

  return (
    <div className="container py-10">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
          <Shield className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage users, requests, and system analytics.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {statCards.map((s) => (
          <Card key={s.label} className="shadow-card">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent">
                <s.icon className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className={`font-display text-2xl font-bold ${s.color}`}>{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="requests">Blood Requests</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Users Tab */}
        <TabsContent value="users">
          <Card className="shadow-card">
            <CardHeader>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle className="font-display">Manage Users</CardTitle>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input placeholder="Search users..." className="pl-10 w-52" value={userSearch} onChange={(e) => setUserSearch(e.target.value)} />
                  </div>
                  <Select value={roleFilter} onValueChange={setRoleFilter}>
                    <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Roles</SelectItem>
                      <SelectItem value="donor">Donors</SelectItem>
                      <SelectItem value="recipient">Recipients</SelectItem>
                      <SelectItem value="hospital">Hospitals</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Blood Group</TableHead>
                    <TableHead>City</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell className="font-medium">{u.name}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">{u.email}</TableCell>
                      <TableCell><Badge variant="secondary" className="capitalize">{u.role}</Badge></TableCell>
                      <TableCell className="font-display font-bold text-primary">{u.bloodGroup}</TableCell>
                      <TableCell>{u.city}</TableCell>
                      <TableCell>
                        <Badge className={u.status === "active" ? "bg-green-100 text-green-700 border-green-200 hover:bg-green-100" : "bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/10"}>
                          {u.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="ghost" onClick={() => toggleUserStatus(u.id)}>
                          {u.status === "active" ? "Suspend" : "Activate"}
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => deleteUser(u.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {filteredUsers.length === 0 && <p className="text-center py-8 text-muted-foreground text-sm">No users found.</p>}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Requests Tab */}
        <TabsContent value="requests">
          <Card className="shadow-card">
            <CardHeader><CardTitle className="font-display">Blood Requests</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead>Blood Group</TableHead>
                    <TableHead>Units</TableHead>
                    <TableHead>Hospital</TableHead>
                    <TableHead>Urgency</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requests.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-medium">{r.patient}</TableCell>
                      <TableCell className="font-display font-bold text-primary">{r.bloodGroup}</TableCell>
                      <TableCell>{r.units}</TableCell>
                      <TableCell>{r.hospital}</TableCell>
                      <TableCell>
                        <Badge variant={r.urgency === "critical" ? "destructive" : r.urgency === "urgent" ? "default" : "secondary"}>
                          {r.urgency}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={
                          r.status === "fulfilled" ? "bg-green-100 text-green-700 border-green-200 hover:bg-green-100" :
                          r.status === "approved" ? "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100" :
                          "bg-yellow-100 text-yellow-700 border-yellow-200 hover:bg-yellow-100"
                        }>{r.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {r.status === "pending" && (
                          <div className="flex justify-end gap-1">
                            <Button size="sm" variant="hero" className="h-7 text-xs" onClick={() => updateRequestStatus(r.id, "approved")}>Approve</Button>
                            <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => updateRequestStatus(r.id, "rejected")}>Reject</Button>
                          </div>
                        )}
                        {r.status === "approved" && (
                          <Button size="sm" variant="secondary" className="h-7 text-xs" onClick={() => updateRequestStatus(r.id, "fulfilled")}>Mark Fulfilled</Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="shadow-card">
              <CardHeader><CardTitle className="font-display">Blood Group Distribution</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { group: "O+", pct: 38 }, { group: "A+", pct: 27 }, { group: "B+", pct: 22 },
                    { group: "AB+", pct: 7 }, { group: "O-", pct: 3 }, { group: "A-", pct: 1.5 },
                    { group: "B-", pct: 1 }, { group: "AB-", pct: 0.5 },
                  ].map((d) => (
                    <div key={d.group} className="flex items-center gap-3">
                      <span className="w-10 font-display font-bold text-sm text-primary">{d.group}</span>
                      <div className="flex-1 h-3 rounded-full bg-muted overflow-hidden">
                        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${d.pct * 2.5}%` }} />
                      </div>
                      <span className="w-12 text-right text-sm text-muted-foreground">{d.pct}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader><CardTitle className="font-display">Monthly Activity</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { month: "Jan", donations: 120, requests: 95 },
                    { month: "Feb", donations: 145, requests: 110 },
                    { month: "Mar", donations: 98, requests: 130 },
                  ].map((m) => (
                    <div key={m.month} className="rounded-lg border border-border p-3">
                      <p className="font-display font-semibold text-foreground">{m.month} 2026</p>
                      <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                        <div><span className="text-muted-foreground">Donations: </span><span className="font-bold text-primary">{m.donations}</span></div>
                        <div><span className="text-muted-foreground">Requests: </span><span className="font-bold text-foreground">{m.requests}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card md:col-span-2">
              <CardHeader><CardTitle className="font-display">System Summary</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[
                    { label: "Active Donors", value: "12,450", change: "+8%" },
                    { label: "This Month Donations", value: "98", change: "+12%" },
                    { label: "Requests Fulfilled", value: "89%", change: "+3%" },
                    { label: "Avg Response Time", value: "2.4 hrs", change: "-15%" },
                  ].map((s) => (
                    <div key={s.label} className="text-center rounded-lg border border-border p-4">
                      <p className="text-2xl font-display font-bold text-foreground">{s.value}</p>
                      <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
                      <p className={`text-xs font-medium mt-1 ${s.change.startsWith("+") ? "text-green-600" : "text-primary"}`}>{s.change} vs last month</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminDashboard;
