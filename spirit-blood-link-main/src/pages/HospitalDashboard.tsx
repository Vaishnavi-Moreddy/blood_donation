import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Building, Plus, Pencil, Trash2, Package } from "lucide-react";
import { bloodGroups } from "@/data/mockData";
import { toast } from "sonner";

interface InventoryItem {
  id: string;
  bloodGroup: string;
  unitsAvailable: number;
  lastUpdated: string;
}

const initialInventory: InventoryItem[] = [
  { id: "1", bloodGroup: "A+", unitsAvailable: 45, lastUpdated: "2026-03-10" },
  { id: "2", bloodGroup: "A-", unitsAvailable: 12, lastUpdated: "2026-03-09" },
  { id: "3", bloodGroup: "B+", unitsAvailable: 38, lastUpdated: "2026-03-11" },
  { id: "4", bloodGroup: "B-", unitsAvailable: 8, lastUpdated: "2026-03-08" },
  { id: "5", bloodGroup: "AB+", unitsAvailable: 22, lastUpdated: "2026-03-10" },
  { id: "6", bloodGroup: "AB-", unitsAvailable: 5, lastUpdated: "2026-03-07" },
  { id: "7", bloodGroup: "O+", unitsAvailable: 60, lastUpdated: "2026-03-11" },
  { id: "8", bloodGroup: "O-", unitsAvailable: 15, lastUpdated: "2026-03-09" },
];

const pendingRequests = [
  { id: "r1", patient: "Meera Kapoor", bloodGroup: "O-", units: 2, urgency: "critical", hospital: "City Hospital" },
  { id: "r2", patient: "Rajesh Nair", bloodGroup: "A+", units: 1, urgency: "urgent", hospital: "City Hospital" },
  { id: "r3", patient: "Fatima Khan", bloodGroup: "B+", units: 3, urgency: "normal", hospital: "City Hospital" },
];

const HospitalDashboard = () => {
  const [inventory, setInventory] = useState(initialInventory);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [editUnits, setEditUnits] = useState("");
  const [addGroup, setAddGroup] = useState("");
  const [addUnits, setAddUnits] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [requests, setRequests] = useState(pendingRequests);

  const updateUnits = (id: string) => {
    if (!editUnits) return;
    setInventory(inventory.map((i) => i.id === id ? { ...i, unitsAvailable: Number(editUnits), lastUpdated: new Date().toISOString().split("T")[0] } : i));
    setEditingItem(null);
    setEditUnits("");
    toast.success("Inventory updated successfully.");
  };

  const addInventory = () => {
    if (!addGroup || !addUnits) { toast.error("Select blood group and enter units."); return; }
    const existing = inventory.find((i) => i.bloodGroup === addGroup);
    if (existing) {
      setInventory(inventory.map((i) => i.bloodGroup === addGroup ? { ...i, unitsAvailable: i.unitsAvailable + Number(addUnits), lastUpdated: new Date().toISOString().split("T")[0] } : i));
    } else {
      setInventory([...inventory, { id: Date.now().toString(), bloodGroup: addGroup, unitsAvailable: Number(addUnits), lastUpdated: new Date().toISOString().split("T")[0] }]);
    }
    setAddGroup(""); setAddUnits(""); setDialogOpen(false);
    toast.success("Blood stock added.");
  };

  const approveRequest = (id: string) => {
    setRequests(requests.filter((r) => r.id !== id));
    toast.success("Request approved and donor notified.");
  };

  const rejectRequest = (id: string) => {
    setRequests(requests.filter((r) => r.id !== id));
    toast.info("Request rejected.");
  };

  const getStockLevel = (units: number) => {
    if (units <= 10) return <Badge variant="destructive">Critical</Badge>;
    if (units <= 25) return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100">Low</Badge>;
    return <Badge className="bg-green-100 text-green-700 border-green-200 hover:bg-green-100">Good</Badge>;
  };

  const totalUnits = inventory.reduce((sum, i) => sum + i.unitsAvailable, 0);

  return (
    <div className="container py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent"><Building className="h-5 w-5 text-accent-foreground" /></div>
            <h1 className="font-display text-3xl font-bold text-foreground">Hospital Dashboard</h1>
          </div>
          <p className="mt-1 ml-[52px] text-muted-foreground">City Hospital, Mumbai</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="hero"><Plus className="mr-2 h-4 w-4" />Add Stock</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle className="font-display">Add Blood Stock</DialogTitle></DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label>Blood Group</Label>
                <Select value={addGroup} onValueChange={setAddGroup}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>{bloodGroups.map((bg) => <SelectItem key={bg} value={bg}>{bg}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Units</Label>
                <Input type="number" min="1" value={addUnits} onChange={(e) => setAddUnits(e.target.value)} placeholder="10" />
              </div>
              <Button variant="hero" className="w-full" onClick={addInventory}>Add to Inventory</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        <Card className="shadow-card"><CardContent className="p-5"><p className="text-sm text-muted-foreground">Total Units</p><p className="font-display text-3xl font-bold text-primary">{totalUnits}</p></CardContent></Card>
        <Card className="shadow-card"><CardContent className="p-5"><p className="text-sm text-muted-foreground">Blood Groups</p><p className="font-display text-3xl font-bold text-foreground">{inventory.length}</p></CardContent></Card>
        <Card className="shadow-card"><CardContent className="p-5"><p className="text-sm text-muted-foreground">Pending Requests</p><p className="font-display text-3xl font-bold text-foreground">{requests.length}</p></CardContent></Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Inventory table */}
        <Card className="shadow-card lg:col-span-2">
          <CardHeader><CardTitle className="font-display flex items-center gap-2"><Package className="h-5 w-5" />Blood Inventory</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Blood Group</TableHead>
                  <TableHead>Units</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Updated</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inventory.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-display font-bold text-primary">{item.bloodGroup}</TableCell>
                    <TableCell>
                      {editingItem?.id === item.id ? (
                        <div className="flex items-center gap-2">
                          <Input type="number" min="0" className="w-20 h-8" value={editUnits} onChange={(e) => setEditUnits(e.target.value)} />
                          <Button size="sm" variant="hero" onClick={() => updateUnits(item.id)}>Save</Button>
                          <Button size="sm" variant="ghost" onClick={() => setEditingItem(null)}>✕</Button>
                        </div>
                      ) : (
                        <span className="font-medium">{item.unitsAvailable}</span>
                      )}
                    </TableCell>
                    <TableCell>{getStockLevel(item.unitsAvailable)}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{item.lastUpdated}</TableCell>
                    <TableCell className="text-right">
                      <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => { setEditingItem(item); setEditUnits(String(item.unitsAvailable)); }}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => { setInventory(inventory.filter((i) => i.id !== item.id)); toast.success("Removed."); }}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Pending requests */}
        <Card className="shadow-card">
          <CardHeader><CardTitle className="font-display">Pending Requests</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {requests.length === 0 && <p className="text-sm text-muted-foreground text-center py-8">No pending requests.</p>}
            {requests.map((r) => (
              <div key={r.id} className="rounded-lg border border-border p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm text-foreground">{r.patient}</span>
                  <Badge variant={r.urgency === "critical" ? "destructive" : r.urgency === "urgent" ? "default" : "secondary"}>
                    {r.urgency}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{r.bloodGroup} · {r.units} unit(s)</p>
                <div className="mt-2 flex gap-2">
                  <Button size="sm" variant="hero" className="flex-1 h-7 text-xs" onClick={() => approveRequest(r.id)}>Approve</Button>
                  <Button size="sm" variant="ghost" className="flex-1 h-7 text-xs" onClick={() => rejectRequest(r.id)}>Reject</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HospitalDashboard;
