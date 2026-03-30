import { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Trash2, Quote, Eye, Calendar, User, CreditCard, Mail, Clock, Briefcase, Wallet } from "lucide-react";
import { toast } from "sonner";

// Updated Type to match your backend response
type QuoteRequest = {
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
};

export default function QuoteManager() {
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const API_URL = "https://pricebackend-n0qq.onrender.com/api/qoute";

  const fetchQuotes = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      // Your backend returns the array directly
      setQuotes(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch quotes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchQuotes(); }, []);

  const openQuote = (quote: QuoteRequest) => {
    setSelectedQuote(quote);
    setIsViewOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Permanently delete this quote request?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      setQuotes(quotes.filter((q) => q._id !== id));
      toast.success("Quote deleted successfully");
    } catch (err) {
      toast.error("Failed to delete the quote");
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col gap-1 border-b pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-3 text-foreground">
          <Quote className="h-8 w-8 text-primary" />
          Quote Requests
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">
          Manage detailed project inquiries and client submissions.
        </p>
      </div>

      {/* Desktop View */}
      <Card className="hidden md:block border shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Services</TableHead>
              <TableHead>Budget</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={5} className="text-center py-10">Loading...</TableCell></TableRow>
            ) : quotes.length === 0 ? (
              <TableRow><TableCell colSpan={5} className="text-center py-10 text-muted-foreground">No quotes found.</TableCell></TableRow>
            ) : (
              quotes.map((q) => (
                <TableRow key={q._id} className="hover:bg-muted/30 transition-colors cursor-pointer" onClick={() => openQuote(q)}>
                  <TableCell className="text-xs font-mono text-muted-foreground">
                    {new Date(q.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="font-semibold text-foreground">{q.name}</div>
                    <div className="text-xs text-muted-foreground">{q.email}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {q.services?.map((s, i) => (
                        <Badge key={i} variant="secondary" className="text-[10px] py-0">{s}</Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    {q.budget}
                  </TableCell>
                  <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => openQuote(q)}>
                        <Eye className="h-4 w-4 text-primary" />
                      </Button>
                      <Button variant="outline" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={() => handleDelete(q._id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Mobile Card View */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {quotes.map((q) => (
          <Card key={q._id} className="shadow-sm border-l-4 border-l-primary" onClick={() => openQuote(q)}>
            <CardContent className="p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div className="font-bold text-lg">{q.name}</div>
                <div className="text-[10px] text-muted-foreground font-mono">{new Date(q.createdAt).toLocaleDateString()}</div>
              </div>
              <div className="text-sm text-emerald-600 font-bold">{q.budget}</div>
              <div className="flex flex-wrap gap-1">
                {q.services?.map((s, i) => <Badge key={i} className="text-[9px]">{s}</Badge>)}
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="secondary" size="sm" onClick={() => openQuote(q)}>Details</Button>
                <Button variant="ghost" size="sm" className="text-destructive" onClick={(e) => { e.stopPropagation(); handleDelete(q._id); }}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detail Modal */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="sm:max-w-[700px] p-0 gap-0 overflow-hidden border-none shadow-2xl">
          <div className="bg-primary p-6 text-primary-foreground">
            <div className="flex items-center justify-between mb-4">
              <Badge className="bg-white/20 text-white border-none">{selectedQuote?.timeline}</Badge>
              <span className="text-xs opacity-70">{selectedQuote ? new Date(selectedQuote.createdAt).toLocaleString() : ""}</span>
            </div>
            <DialogTitle className="text-3xl font-bold">{selectedQuote?.name}</DialogTitle>
            <DialogDescription className="text-primary-foreground/80 font-medium">
              {selectedQuote?.company || "No Company Specified"}
            </DialogDescription>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 bg-card">
            {/* Contact Info */}
            <div className="space-y-4 md:col-span-1">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Contact Info</label>
                <div className="flex items-center gap-2 text-sm"><Mail className="h-4 w-4 text-primary" /> {selectedQuote?.email}</div>
                <div className="flex items-center gap-2 text-sm"><User className="h-4 w-4 text-primary" /> {selectedQuote?.number}</div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Project Financials</label>
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-600"><Wallet className="h-4 w-4" /> {selectedQuote?.budget}</div>
                <div className="flex items-center gap-2 text-sm"><Clock className="h-4 w-4 text-primary" /> {selectedQuote?.timeline}</div>
              </div>
            </div>

            {/* Project Body */}
            <div className="md:col-span-2 space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Services Requested</label>
                <div className="flex flex-wrap gap-2">
                  {selectedQuote?.services?.map((s, i) => (
                    <Badge key={i} variant="outline" className="bg-muted/50 border-primary/20">{s}</Badge>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Description</label>
                <div className="bg-muted/30 p-4 rounded-xl border border-dashed text-sm leading-relaxed whitespace-pre-wrap">
                  {selectedQuote?.desc}
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-muted/20 border-t flex justify-between items-center">
            <Button variant="ghost" size="sm" onClick={() => setIsViewOpen(false)}>Close</Button>
            <Button variant="destructive" size="sm" onClick={() => { if (selectedQuote) handleDelete(selectedQuote._id); setIsViewOpen(false); }}>
              Delete Request
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}