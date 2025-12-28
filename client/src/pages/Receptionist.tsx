import Layout from "@/components/layout/Layout";
import { recentCalls } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Phone, PhoneMissed, Mic, Play, MoreVertical, Calendar, User, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Receptionist() {
  const [selectedCall, setSelectedCall] = useState(recentCalls[0]);

  return (
    <Layout>
      <div className="flex flex-col h-[calc(100vh-8rem)]">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold">AI Receptionist</h1>
            <p className="text-muted-foreground">Review call logs, recordings, and AI transcripts.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Clock className="w-4 h-4" /> Hours & Settings
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white gap-2">
              <Phone className="w-4 h-4" /> AI Active
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full min-h-0">
          
          {/* Call List */}
          <Card className="lg:col-span-1 flex flex-col min-h-0 border-sidebar-border/20 shadow-sm">
            <CardHeader className="pb-3 border-b">
              <CardTitle className="text-lg">Call History</CardTitle>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search calls..." 
                  className="w-full text-sm px-3 py-2 bg-muted/50 border rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </CardHeader>
            <CardContent className="p-0 flex-1 overflow-hidden">
              <ScrollArea className="h-full">
                <div className="flex flex-col">
                  {recentCalls.map((call) => (
                    <button
                      key={call.id}
                      onClick={() => setSelectedCall(call)}
                      className={cn(
                        "flex items-start gap-3 p-4 border-b hover:bg-muted/50 transition-colors text-left",
                        selectedCall.id === call.id ? "bg-primary/5 border-l-4 border-l-primary" : "border-l-4 border-l-transparent"
                      )}
                    >
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1",
                        call.status === 'missed' ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                      )}>
                        {call.status === 'missed' ? <PhoneMissed className="w-4 h-4" /> : <Phone className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <span className="font-semibold text-sm truncate">{call.caller}</span>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">{call.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate mb-2">{call.summary}</p>
                        <div className="flex gap-1 flex-wrap">
                          {call.booked && <Badge variant="secondary" className="text-[10px] h-5 px-1.5 bg-green-100 text-green-800 border-green-200">Booked</Badge>}
                          <Badge variant="outline" className="text-[10px] h-5 px-1.5">{call.intent}</Badge>
                        </div>
                      </div>
                    </button>
                  ))}
                   {/* Duplicate calls to fill scroll */}
                   {recentCalls.map((call) => (
                    <button
                      key={call.id + 'dup'}
                      onClick={() => setSelectedCall(call)}
                      className={cn(
                        "flex items-start gap-3 p-4 border-b hover:bg-muted/50 transition-colors text-left",
                        "border-l-4 border-l-transparent"
                      )}
                    >
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1",
                        call.status === 'missed' ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                      )}>
                         {call.status === 'missed' ? <PhoneMissed className="w-4 h-4" /> : <Phone className="w-4 h-4" />}
                      </div>
                       <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <span className="font-semibold text-sm truncate">{call.caller}</span>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">{call.time}</span>
                        </div>
                         <p className="text-xs text-muted-foreground truncate mb-2">{call.summary}</p>
                       </div>
                    </button>
                   ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Call Detail */}
          <Card className="lg:col-span-2 flex flex-col min-h-0 border-sidebar-border/20 shadow-md">
            {selectedCall ? (
              <>
                <CardHeader className="border-b pb-4">
                  <div className="flex justify-between items-start">
                    <div className="flex gap-4">
                       <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xl font-display font-bold text-slate-600 dark:text-slate-300">
                         {selectedCall.caller.charAt(0)}
                       </div>
                       <div>
                         <CardTitle className="text-xl">{selectedCall.caller}</CardTitle>
                         <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                           <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {selectedCall.number}</span>
                           <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Springfield, MO</span>
                         </div>
                       </div>
                    </div>
                    <div className="flex gap-2">
                       <Button variant="outline" size="sm">Call Back</Button>
                       <Button size="sm">Create Lead</Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 overflow-y-auto p-6 space-y-8">
                  
                  {/* Summary Section */}
                  <div className="bg-muted/30 p-4 rounded-lg border border-border">
                    <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <Mic className="w-4 h-4 text-primary" /> AI Summary
                    </h3>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {selectedCall.summary} The caller mentioned they noticed water spots on the ceiling after the recent storm. They are concerned about potential mold and would like someone to come out as soon as possible.
                    </p>
                    <div className="mt-4 flex gap-4 text-sm">
                      <div className="flex flex-col">
                         <span className="text-xs text-muted-foreground uppercase font-semibold">Interest Level</span>
                         <span className="font-medium text-green-600">High</span>
                      </div>
                      <div className="flex flex-col">
                         <span className="text-xs text-muted-foreground uppercase font-semibold">Service Type</span>
                         <span className="font-medium">Repair / Inspection</span>
                      </div>
                      <div className="flex flex-col">
                         <span className="text-xs text-muted-foreground uppercase font-semibold">Duration</span>
                         <span className="font-medium">{selectedCall.duration}</span>
                      </div>
                    </div>
                  </div>

                  {/* Transcript Section */}
                  <div>
                    <h3 className="text-sm font-semibold mb-4 text-muted-foreground uppercase tracking-wider">Conversation Transcript</h3>
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0">AI</div>
                        <div className="bg-muted/40 p-3 rounded-r-lg rounded-bl-lg text-sm max-w-[80%]">
                          Hello, thanks for calling Apex Roofing. This is our automated assistant. How can I help you today?
                        </div>
                      </div>
                      
                      <div className="flex gap-4 flex-row-reverse">
                         <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 shrink-0">
                           {selectedCall.caller.charAt(0)}
                         </div>
                         <div className="bg-white dark:bg-slate-800 border p-3 rounded-l-lg rounded-br-lg text-sm max-w-[80%] shadow-sm">
                           Hi, I think I have a leak. I saw some stains on my ceiling this morning.
                         </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0">AI</div>
                        <div className="bg-muted/40 p-3 rounded-r-lg rounded-bl-lg text-sm max-w-[80%]">
                          I'm sorry to hear that. We can definitely help. Where are you located, and is the water currently dripping?
                        </div>
                      </div>

                       <div className="flex gap-4 flex-row-reverse">
                         <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 shrink-0">
                           {selectedCall.caller.charAt(0)}
                         </div>
                         <div className="bg-white dark:bg-slate-800 border p-3 rounded-l-lg rounded-br-lg text-sm max-w-[80%] shadow-sm">
                           No dripping right now, just the stains. I'm at 123 Maple Ave.
                         </div>
                      </div>
                    </div>
                  </div>

                  {/* Audio Player Mock */}
                  <div className="bg-slate-900 text-white p-4 rounded-lg flex items-center gap-4">
                    <button className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary/90 transition">
                      <Play className="w-5 h-5 ml-1 text-white" />
                    </button>
                    <div className="flex-1">
                      <div className="h-1 bg-white/20 rounded-full w-full overflow-hidden">
                        <div className="h-full bg-primary w-1/3"></div>
                      </div>
                      <div className="flex justify-between text-xs text-slate-400 mt-1">
                        <span>0:45</span>
                        <span>{selectedCall.duration}</span>
                      </div>
                    </div>
                  </div>

                </CardContent>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-muted-foreground">
                Select a call to view details
              </div>
            )}
          </Card>
        </div>
      </div>
    </Layout>
  );
}
