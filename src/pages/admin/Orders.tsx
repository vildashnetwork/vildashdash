import { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Trash2, Eye, RefreshCcw, Calendar, DollarSign, Building2, Phone, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const BASE_URL = "https://pricebackend-n0qq.onrender.com/api/qoute";

interface Booking {
  _id: string;
  name: string;
  email: string;
  number: string;
  company: string;
  services: string[];
  budget: string;
  timeline: string;
  desc: string;
  createdAt: string;
}

export default function AdminBookings() {
  const { toast } = useToast();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Booking | null>(null);
  const [viewOpen, setViewOpen] = useState(false);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await axios.get(BASE_URL);
      setBookings(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      toast({ title: "Fetch Error", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Permanent delete this request?")) return;
    try {
      await axios.delete(`${BASE_URL}/${id}`);
      setBookings(prev => prev.filter(b => b._id !== id));
      toast({ title: "Request deleted" });
    } catch (err) {
      toast({ title: "Delete failed", variant: "destructive" });
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Project Leads</h1>
          <p className="text-muted-foreground text-sm">Manage incoming service requests.</p>
        </div>
        <Button variant="outline" size="sm" onClick={fetchBookings} disabled={loading} className="w-full md:w-auto">
          <RefreshCcw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
          Sync Backend
        </Button>
      </div>

      {/* MOBILE VIEW: Grid of Cards (Visible on Small Screens) */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {bookings.map((b) => (
          <Card key={b._id} className="border-border/40 bg-card/60">
            <CardContent className="p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg">{b.name}</h3>
                  <p className="text-xs text-muted-foreground">{b.company || "Personal Project"}</p>
                </div>
                <Badge className="bg-green-500/10 text-green-500 border-none">{b.budget}</Badge>
              </div>

              <div className="flex flex-wrap gap-1">
                {b.services.map(s => (
                  <Badge key={s} variant="outline" className="text-[10px] opacity-80">{s}</Badge>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs py-2 border-y border-border/20">
                <div className="flex items-center gap-1"><Phone size={12} /> {b.number}</div>
                <div className="flex items-center gap-1"><Calendar size={12} /> {b.timeline}</div>
              </div>

              <div className="flex gap-2 pt-1">
                <Button className="flex-1 h-9" variant="secondary" onClick={() => { setSelected(b); setViewOpen(true); }}>
                  <Eye className="h-4 w-4 mr-2" /> View
                </Button>
                <Button className="h-9 w-12" variant="ghost" onClick={() => handleDelete(b._id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* DESKTOP VIEW: Table (Hidden on Small Screens) */}
      <Card className="hidden md:block border-border/40 bg-card/60 backdrop-blur-md">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Client / Contact</TableHead>
                <TableHead>Services</TableHead>
                <TableHead>Budget</TableHead>
                <TableHead>Timeline</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((b) => (
                <TableRow key={b._id}>
                  <TableCell>
                    <div className="font-semibold">{b.name}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <Phone size={10} /> {b.number}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1 flex-wrap max-w-[200px]">
                      {b.services.map(s => (
                        <Badge key={s} variant="secondary" className="text-[10px] whitespace-nowrap">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-green-500 whitespace-nowrap">{b.budget}</TableCell>
                  <TableCell className="text-xs italic text-muted-foreground">{b.timeline}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button size="icon" variant="ghost" onClick={() => { setSelected(b); setViewOpen(true); }}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(b._id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* DETAILED VIEW MODAL */}
      <Dialog open={viewOpen} onOpenChange={setViewOpen}>
        <DialogContent className="w-[95%] max-w-[500px] rounded-2xl border-border/40">
          <DialogHeader>
            <DialogTitle className="text-xl md:text-2xl">Project Brief</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-6 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase text-muted-foreground font-bold flex items-center gap-1"><Building2 size={10} /> Company</span>
                  <p className="text-sm font-medium">{selected.company || "N/A"}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase text-muted-foreground font-bold flex items-center gap-1"><Phone size={10} /> Phone</span>
                  <p className="text-sm font-medium">{selected.number}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase text-muted-foreground font-bold flex items-center gap-1"><Mail size={10} /> Email</span>
                  <p className="text-sm font-medium truncate">{selected.email}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase text-muted-foreground font-bold text-green-500 flex items-center gap-1"><DollarSign size={10} /> Budget</span>
                  <p className="text-sm font-bold">{selected.budget}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/50 border border-border/50">
                <span className="text-[10px] uppercase text-muted-foreground font-bold">Message / Description</span>
                <p className="text-sm mt-2 leading-relaxed italic">"{selected.desc}"</p>
              </div>

              <div className="flex items-center justify-between text-[10px] text-muted-foreground pt-4 border-t border-border/20">
                <span>Timeline: {selected.timeline}</span>
                <span>Ref: {selected._id.slice(-6)}</span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}