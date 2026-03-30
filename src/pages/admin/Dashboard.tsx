import { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Send, Clock, MessageSquare, Briefcase, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns"; // Recommended for date formatting

// Define types for our data
interface ActivityItem {
  id: string;
  type: "quote" | "message";
  user: string;
  detail: string;
  date: Date;
  status?: string;
}

export default function Dashboard() {
  const [quotes, setQuotes] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState([
    { title: "Total Quotes", value: "0", icon: FileText, color: "text-blue-500" },
    { title: "Client Messages", value: "0", icon: MessageSquare, color: "text-green-500" },
    { title: "Active Projects", value: "0", icon: Briefcase, color: "text-purple-500" },
    { title: "Pending Review", value: "0", icon: Clock, color: "text-orange-500" },
  ]);
  const [recentActivity, setRecentActivity] = useState<ActivityItem[]>([]);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      // 1. Fetch from multiple endpoints simultaneously
      const [quotesRes, messagesRes] = await Promise.all([
        axios.get("https://pricebackend-n0qq.onrender.com/api/qoute"),
        axios.get("https://pricebackend-n0qq.onrender.com/api/contact")
      ]);

      const allQuotes = quotesRes.data || [];
      const allMessages = messagesRes.data || [];

      setQuotes(allQuotes);
      setMessages(allMessages);

      // 2. Calculate Stats
      const totalQuotes = allQuotes.length;
      const totalMessages = allMessages.length;
      const pendingQuotes = allQuotes.filter((q: any) => !q.status || q.status === "pending").length;

      setStats([
        { title: "Total Quotes", value: `${totalQuotes}`, icon: FileText, color: "text-blue-500" },
        { title: "Client Messages", value: `${totalMessages}`, icon: MessageSquare, color: "text-green-500" },
        { title: "Active Projects", value: "12", icon: Briefcase, color: "text-purple-500" }, // Mocked or logic based
        { title: "Pending Review", value: `${pendingQuotes}`, icon: Clock, color: "text-orange-500" },
      ]);

      // 3. Create Merged Activity Feed
      const combined: ActivityItem[] = [
        ...allQuotes.map((q: any) => ({
          id: q._id,
          type: "quote" as const,
          user: q.name,
          detail: `Requested quote for: ${q.services?.join(", ")}`,
          date: new Date(q.createdAt),
          status: q.status
        })),
        ...allMessages.map((m: any) => ({
          id: m._id,
          type: "message" as const,
          user: m.name,
          detail: `Sent a message: "${m.subject}"`,
          date: new Date(m.createdAt)
        }))
      ].sort((a, b) => b.date.getTime() - a.date.getTime()); // Sort newest first

      setRecentActivity(combined.slice(0, 8)); // Get top 8 recent actions

    } catch (err) {
      console.error("Dashboard Sync Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (type: string, status?: string) => {
    if (type === "message") return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    if (status === "sent") return "bg-green-500/10 text-green-500 border-green-500/20";
    return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
  };

  if (loading) return <div className="p-10 text-center animate-pulse">Loading Production Data...</div>;

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold font-display tracking-tight">VILDASH Console</h1>
        <p className="text-muted-foreground mt-1">Real-time synchronization with production backend.</p>
      </div>

      {/* KPI CARDS */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        {/* RECENT QUOTES TABLE - Taking 4 columns */}
        <Card className="lg:col-span-4 border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-500" />
              Latest Quote Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {quotes.slice(0, 5).map((q) => (
                <div key={q._id} className="flex items-center justify-between p-4 rounded-xl border border-border/40 bg-muted/20">
                  <div className="space-y-1">
                    <p className="font-semibold leading-none">{q.name}</p>
                    <p className="text-xs text-muted-foreground">{q.email}</p>
                    <div className="flex gap-2 mt-2">
                      {q.services?.slice(0, 2).map((s: string) => (
                        <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary border border-border">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Badge variant="outline" className={getStatusColor("quote", q.status)}>
                    {q.status || "new"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* RECENT ACTIVITY FEED - Taking 3 columns */}
        <Card className="lg:col-span-3 border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-orange-500" />
              Live Activity Feed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative space-y-6 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-border before:via-border before:to-transparent">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="relative flex items-start pl-10">
                  <span className={`absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border bg-background ring-8 ring-background ${activity.type === 'quote' ? 'text-blue-500' : 'text-green-500'}`}>
                    {activity.type === "quote" ? <FileText size={16} /> : <MessageSquare size={16} />}
                  </span>
                  <div className="flex flex-col">
                    <p className="text-sm font-medium">
                      <span className="text-foreground">{activity.user}</span>
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-1">{activity.detail}</p>
                    <time className="text-[10px] text-muted-foreground/60 mt-1 uppercase tracking-tighter">
                      {format(activity.date, "MMM d, h:mm a")}
                    </time>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}