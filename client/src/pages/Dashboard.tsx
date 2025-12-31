import Layout from "@/components/layout/Layout";
import { useStats, useCalls, useWeatherAlerts } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Phone, CalendarCheck, CheckCircle2, AlertTriangle, TrendingUp, CloudHail, FileText, DollarSign } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";

// Mock revenue data (in real app, this would come from API)
const revenueData = [
  { name: 'Mon', total: 12000 },
  { name: 'Tue', total: 18000 },
  { name: 'Wed', total: 15000 },
  { name: 'Thu', total: 24000 },
  { name: 'Fri', total: 32000 },
  { name: 'Sat', total: 28000 },
  { name: 'Sun', total: 10000 },
];

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useStats();
  const { data: calls = [], isLoading: callsLoading } = useCalls(4);
  const { data: weatherAlerts = [], isLoading: alertsLoading } = useWeatherAlerts();

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">Overview</h1>
            <p className="text-muted-foreground mt-1">Here's what's happening in your business today.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="hidden md:flex">
              Last 7 Days
            </Button>
            <Button className="font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
              + New Lead
            </Button>
          </div>
        </div>

        {/* Hero KPI Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-sidebar text-sidebar-foreground border-sidebar-border relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Phone className="w-16 h-16" />
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-sidebar-foreground/60 uppercase tracking-wider">AI Answered</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-display font-bold">
                {statsLoading ? "..." : stats?.callsAnswered || 0}
              </div>
              <p className="text-xs text-green-400 flex items-center mt-1">
                <ArrowUpRight className="w-3 h-3 mr-1" /> +12% this week
              </p>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden group hover:border-primary/50 transition-colors">
             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity text-primary">
              <CalendarCheck className="w-16 h-16" />
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Inspections</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-display font-bold text-foreground">
                {statsLoading ? "..." : stats?.inspectionsBooked || 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Scheduled for this week
              </p>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden group hover:border-primary/50 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity text-primary">
              <CheckCircle2 className="w-16 h-16" />
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Jobs Won</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-display font-bold text-foreground">
                {statsLoading ? "..." : stats?.jobsWon || 0}
              </div>
              <p className="text-xs text-green-600 font-medium flex items-center mt-1">
                ${statsLoading ? "..." : ((stats?.estimatedRevenue || 0) / 1000).toFixed(1)}k Estimated Value
              </p>
            </CardContent>
          </Card>

          <Card className="bg-primary text-primary-foreground border-primary relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <TrendingUp className="w-16 h-16" />
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-primary-foreground/80 uppercase tracking-wider">Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-display font-bold">
                ${statsLoading ? "..." : (stats?.estimatedRevenue || 0).toLocaleString()}
              </div>
               <p className="text-xs text-primary-foreground/80 flex items-center mt-1">
                <ArrowUpRight className="w-3 h-3 mr-1" /> +8% vs last month
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Revenue Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue Forecast</CardTitle>
                <CardDescription>Estimated revenue based on won jobs and active quotes.</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis 
                      stroke="#888888" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(value) => `$${value}`} 
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                      itemStyle={{ color: 'hsl(var(--foreground))' }}
                    />
                    <Area type="monotone" dataKey="total" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Recent Activity / Calls */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Recent AI Interceptions</CardTitle>
                  <CardDescription>Calls handled by your AI receptionist today.</CardDescription>
                </div>
                <Button variant="outline" size="sm">View All Logs</Button>
              </CardHeader>
              <CardContent>
                {callsLoading ? (
                  <div className="text-center py-8 text-muted-foreground">Loading calls...</div>
                ) : calls.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">No recent calls</div>
                ) : (
                  <div className="space-y-4">
                    {calls.map((call) => (
                      <div key={call.id} className="flex items-start justify-between border-b last:border-0 border-border pb-4 last:pb-0">
                        <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${call.status === 'missed' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'}`}>
                            <Phone className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{call.caller} <span className="text-muted-foreground font-normal text-sm">({call.phoneNumber})</span></p>
                            <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">{call.summary}</p>
                            <div className="flex gap-2 mt-2">
                               {call.booked && <Badge variant="secondary" className="bg-primary/10 text-primary border-0 text-[10px] px-2 h-5">Appointment Booked</Badge>}
                               <Badge variant="outline" className="text-[10px] px-2 h-5 text-muted-foreground">{call.intent}</Badge>
                            </div>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-medium text-muted-foreground">
                            {formatDistanceToNow(new Date(call.createdAt), { addSuffix: true })}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">{call.duration}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Widgets */}
          <div className="space-y-6">
            
            {/* Storm Alert */}
            {alertsLoading ? (
              <Card className="bg-slate-900 text-white border-0">
                <CardContent className="p-8 text-center">Loading alerts...</CardContent>
              </Card>
            ) : weatherAlerts.length > 0 ? (
              weatherAlerts.slice(0, 2).map(alert => (
                <Card key={alert.id} className="bg-slate-900 text-white border-0 overflow-hidden relative">
                  <div className="absolute -right-4 -top-4 text-white/5 rotate-12">
                    <CloudHail className="w-32 h-32" />
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 text-yellow-400 mb-2">
                      <AlertTriangle className="w-5 h-5" />
                      <span className="font-bold uppercase tracking-wider text-xs">Storm Alert</span>
                    </div>
                    <CardTitle className="text-xl">{alert.type} Detected</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300 text-sm mb-4">
                      {alert.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                       <span>{alert.location}</span>
                       <span>{formatDistanceToNow(new Date(alert.createdAt), { addSuffix: true })}</span>
                    </div>
                    <Button 
                      className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold"
                      disabled={!!alert.campaignLaunched}
                    >
                      {alert.campaignLaunched ? "Campaign Active" : "Launch Campaign"}
                    </Button>
                  </CardContent>
                </Card>
              ))
            ) : null}

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2">
                <Button variant="outline" className="w-full justify-start h-10">
                  <CalendarCheck className="w-4 h-4 mr-2 text-primary" /> Book Inspection
                </Button>
                <Button variant="outline" className="w-full justify-start h-10">
                  <FileText className="w-4 h-4 mr-2 text-primary" /> Create Quote
                </Button>
                <Button variant="outline" className="w-full justify-start h-10">
                  <DollarSign className="w-4 h-4 mr-2 text-primary" /> Log Payment
                </Button>
              </CardContent>
            </Card>

            {/* Pending Tasks / Leads */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Needs Attention</CardTitle>
              </CardHeader>
              <CardContent>
                 <div className="space-y-3">
                   {[1,2,3].map(i => (
                     <div key={i} className="flex items-center gap-3 p-2 hover:bg-muted/50 rounded-md transition-colors cursor-pointer border border-transparent hover:border-border">
                       <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                       <div className="flex-1 overflow-hidden">
                         <p className="text-sm font-medium truncate">Follow up with Mike regarding estimate #102{i}</p>
                         <p className="text-xs text-muted-foreground">Due today</p>
                       </div>
                     </div>
                   ))}
                 </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
