import Layout from "@/components/layout/Layout";
import { leads } from "@/lib/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, MoreHorizontal, Calendar, Phone, Mail, DollarSign } from "lucide-react";

const PIPELINE_STAGES = [
  { id: "New", label: "New Leads", color: "bg-blue-500" },
  { id: "Contacted", label: "Contacted", color: "bg-indigo-500" },
  { id: "Scheduled", label: "Inspection Set", color: "bg-purple-500" },
  { id: "Quoted", label: "Quote Sent", color: "bg-orange-500" },
  { id: "Won", label: "Jobs Won", color: "bg-green-500" },
];

export default function Leads() {
  return (
    <Layout>
      <div className="flex flex-col h-[calc(100vh-8rem)]">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold">Leads Pipeline</h1>
            <p className="text-muted-foreground">Manage your deals from intake to paid.</p>
          </div>
          <Button className="gap-2 shadow-lg shadow-primary/20">
            <Plus className="w-4 h-4" /> Add Lead
          </Button>
        </div>

        <div className="flex-1 overflow-x-auto min-h-0 pb-4">
          <div className="flex h-full gap-4 min-w-[1200px]">
            {PIPELINE_STAGES.map((stage) => {
              const stageLeads = leads.filter(l => l.stage === stage.id);
              
              // Mocking more leads for visuals if empty
              const displayLeads = stageLeads.length > 0 ? stageLeads : [];
              
              return (
                <div key={stage.id} className="w-[280px] flex flex-col h-full bg-muted/30 rounded-lg border border-border/50">
                  <div className="p-3 flex items-center justify-between border-b border-border/50 bg-muted/20 rounded-t-lg">
                    <div className="flex items-center gap-2">
                       <div className={`w-3 h-3 rounded-full ${stage.color}`} />
                       <span className="font-semibold text-sm uppercase tracking-tight">{stage.label}</span>
                       <Badge variant="secondary" className="text-[10px] h-5 px-1.5">{displayLeads.length + Math.floor(Math.random() * 3)}</Badge>
                    </div>
                  </div>
                  
                  <div className="p-2 flex-1 overflow-y-auto space-y-3">
                    {/* Render Real Leads */}
                    {displayLeads.map(lead => (
                      <Card key={lead.id} className="cursor-grab hover:shadow-md transition-all active:cursor-grabbing group">
                        <CardContent className="p-3 space-y-3">
                          <div className="flex justify-between items-start">
                            <span className="font-semibold text-sm line-clamp-1">{lead.name}</span>
                            <button className="text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                              <MoreHorizontal className="w-4 h-4" />
                            </button>
                          </div>
                          
                          <p className="text-xs text-muted-foreground line-clamp-1">{lead.address}</p>
                          
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-[10px] px-1.5 h-5 bg-green-50 text-green-700 border-green-200">
                              ${lead.value.toLocaleString()}
                            </Badge>
                            {lead.stage === 'Scheduled' && (
                               <Badge variant="outline" className="text-[10px] px-1.5 h-5 bg-blue-50 text-blue-700 border-blue-200">
                                <Calendar className="w-3 h-3 mr-1" /> Tomorrow
                              </Badge>
                            )}
                          </div>
                          
                          <div className="pt-2 mt-2 border-t border-dashed border-border flex justify-between items-center">
                             <div className="flex gap-2 text-muted-foreground">
                               <button className="hover:text-primary transition-colors"><Phone className="w-3 h-3" /></button>
                               <button className="hover:text-primary transition-colors"><Mail className="w-3 h-3" /></button>
                             </div>
                             <span className="text-[10px] text-muted-foreground">{lead.lastContact}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}

                    {/* Mock filler cards to make pipeline look used */}
                    {[1,2].map(i => (
                       <Card key={i} className="cursor-grab hover:shadow-md transition-all opacity-60 hover:opacity-100">
                        <CardContent className="p-3 space-y-3">
                          <div className="flex justify-between items-start">
                            <span className="font-semibold text-sm line-clamp-1">Generic Homeowner {i}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">742 Evergreen Terrace</p>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-[10px] px-1.5 h-5">
                              $8,500
                            </Badge>
                          </div>
                           <div className="pt-2 mt-2 border-t border-dashed border-border flex justify-between items-center">
                             <div className="flex gap-2 text-muted-foreground">
                               <Phone className="w-3 h-3" />
                             </div>
                             <span className="text-[10px] text-muted-foreground">2 days ago</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}

                  </div>
                  
                  <div className="p-2">
                    <Button variant="ghost" className="w-full text-xs text-muted-foreground hover:text-primary h-8 border border-dashed border-border">
                      <Plus className="w-3 h-3 mr-1" /> Add Deal
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
}
