import { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Search,
  Mail,
  Trash2,
  Eye,
  Calendar,
  User,
  MessageSquare,
  Inbox,
  Clock
} from "lucide-react";
import { toast } from "sonner";

// Type matching your Contact.js model
type ContactMessage = {
  _id: string;
  name: string;
  email: string;
  subject: string;
  desc: string;
  createdAt: string;
};

export default function Users() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selectedMsg, setSelectedMsg] = useState<ContactMessage | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const API_URL = "https://pricebackend-n0qq.onrender.com/api/contact";

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      // Backend returns the array directly
      setMessages(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const openMessage = (msg: ContactMessage) => {
    setSelectedMsg(msg);
    setIsViewOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this message permanently?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      setMessages(messages.filter((m) => m._id !== id));
      toast.success("Message deleted");
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  const filteredMessages = messages.filter((m) =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Inbox className="h-8 w-8 text-primary" />
            Contact Inbox
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage inquiries and feedback from your contact form.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search messages..."
            className="pl-10 shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Desktop Inbox */}
      <Card className="hidden md:block border-none shadow-md overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/40">
            <TableRow>
              <TableHead className="w-[150px]">Date</TableHead>
              <TableHead>Sender</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={4} className="text-center py-20">Loading inbox...</TableCell></TableRow>
            ) : filteredMessages.length === 0 ? (
              <TableRow><TableCell colSpan={4} className="text-center py-20 text-muted-foreground">No messages found.</TableCell></TableRow>
            ) : (
              filteredMessages.map((msg) => (
                <TableRow key={msg._id} className="hover:bg-muted/20 transition-colors cursor-pointer" onClick={() => openMessage(msg)}>
                  <TableCell className="text-xs font-medium text-muted-foreground">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="font-semibold">{msg.name}</div>
                    <div className="text-xs text-muted-foreground">{msg.email}</div>
                  </TableCell>
                  <TableCell className="max-w-[300px] truncate font-medium">
                    {msg.subject}
                  </TableCell>
                  <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openMessage(msg)}>
                        <Eye className="h-4 w-4 text-primary" />
                      </Button>
                      <Button variant="ghost" size="icon" className="hover:text-destructive" onClick={() => handleDelete(msg._id)}>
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

      {/* Mobile Feed */}
      <div className="md:hidden space-y-4">
        {filteredMessages.map((msg) => (
          <Card key={msg._id} className="active:scale-[0.98] transition-transform" onClick={() => openMessage(msg)}>
            <CardContent className="p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div className="text-xs font-bold text-primary uppercase tracking-tighter">
                  {new Date(msg.createdAt).toLocaleDateString()}
                </div>
                <Badge variant="outline" className="text-[10px]">Message</Badge>
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">{msg.subject}</h3>
                <p className="text-sm text-muted-foreground">{msg.name}</p>
              </div>
              <div className="pt-2 border-t flex justify-end gap-2">
                <Button variant="secondary" size="sm" className="h-8">Read</Button>
                <Button variant="ghost" size="sm" className="h-8 text-destructive" onClick={(e) => { e.stopPropagation(); handleDelete(msg._id); }}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Message Modal */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="sm:max-w-[650px] p-0 gap-0 overflow-hidden border-none shadow-2xl rounded-2xl">
          <div className="bg-slate-900 p-8 text-white relative">
            <MessageSquare className="absolute right-8 top-8 h-16 w-16 opacity-10" />
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-primary hover:bg-primary border-none text-white">Contact Form</Badge>
              <span className="text-xs opacity-60 flex items-center gap-1">
                <Clock className="h-3 w-3" /> {selectedMsg ? new Date(selectedMsg.createdAt).toLocaleString() : ""}
              </span>
            </div>
            <DialogTitle className="text-3xl font-bold leading-tight">{selectedMsg?.subject}</DialogTitle>
          </div>

          <div className="p-8 space-y-8 bg-white dark:bg-slate-950">
            {/* Sender Details */}
            <div className="flex flex-col sm:flex-row gap-6 p-4 rounded-xl bg-muted/30 border border-border/50">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-muted-foreground block">Sender Name</label>
                  <p className="font-bold text-sm">{selectedMsg?.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-muted-foreground block">Email Address</label>
                  <p className="font-bold text-sm text-primary select-all cursor-pointer">{selectedMsg?.email}</p>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-black uppercase text-muted-foreground tracking-widest flex items-center gap-2">
                <MessageSquare className="h-3 w-3" /> Message Content
              </h4>
              <div className="bg-muted/20 p-6 rounded-2xl border min-h-[150px]">
                <p className="text-base leading-relaxed whitespace-pre-wrap text-foreground/90 italic font-serif">
                  "{selectedMsg?.desc}"
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4">
              <Button variant="outline" className="w-full sm:w-auto" onClick={() => setIsViewOpen(false)}>
                Close Inbox
              </Button>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button
                  className="flex-1 sm:flex-none shadow-lg shadow-primary/20"
                  onClick={() => window.location.href = `mailto:${selectedMsg?.email}?subject=Re: ${selectedMsg?.subject}`}
                >
                  <Mail className="h-4 w-4 mr-2" /> Reply via Email
                </Button>
                <Button
                  variant="destructive"
                  className="shadow-lg shadow-destructive/20"
                  onClick={() => { if (selectedMsg) handleDelete(selectedMsg._id); setIsViewOpen(false); }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}