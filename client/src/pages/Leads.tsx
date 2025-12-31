import Layout from "@/components/layout/Layout";
import { useLeads, useUpdateLead } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, MoreHorizontal, Phone, Mail } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const PIPELINE_STAGES = [
  { id: "New", label: "New Leads", color: "bg-blue-500" },
  { id: "Contacted", label: "Contacted", color: "bg-indigo-500" },
  { id: "Scheduled", label: "Inspection Set", color: "bg-purple-500" },
  { id: "Quoted", label: "Quote Sent", color: "bg-orange-500" },
  { id: "Won", label: "Jobs Won", color: "bg-green-500" },
];

export default function Leads() {
  const { data: leads = [], isLoading } = useLeads();
  const updateLead = useUpdateLead();

  const handleStageChange = (leadId: string, newStage: string) => {
    updateLead.mutate({ id: leadId, data: { stage: newStage } });
  };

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

        {isLoading ? (
          <div className="flex items-center justify-center flex-1 text-muted-foreground">
            Loading pipeline...
          </div>
        ) : (
          <div className="flex-1 overflow-x-auto min-h-0 pb-4">
            <div className="flex h-full gap-4 min-w-[1200px]">
              {PIPELINE_STAGES.map((stage) => {
                const stageLeads = leads.filter(l => l.stage === stage.id);
                
                return (
                  <div key={stage.id} className="w-[280px] flex flex-col h-full bg-muted/30 rounded-lg border border-border/50">
                    <div className="p-3 flex items-center justify-between border-b border-border/50 bg-muted/20 rounded-t-lg">
                      <div className="flex items-center gap-2">
                         <div className={`w-3 h-3 rounded-full ${stage.color}`} />
                         <span className="font-semibold text-sm uppercase tracking-tight">{stage.label}</span>
                         <Badge variant="secondary" className="text-[10px] h-5 px-1.5">{stageLeads.length}</Badge>
                      </div>
                    </div>
                    
                    <div className="p-2 flex-1 overflow-y-auto space-y-3">
                      {stageLeads.map(lead => (
                        <Card key={lead.id} className="cursor-grab hover:shadow-md transition-all active:cursor-grabbing group">
                          <CardContent className="p-3 space-y-3">
                            <div className="flex justify-between items-start">
                              <span className="font-semibold text-sm line-clamp-1">{lead.name}</span>
                              <button className="text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                                <MoreHorizontal className="w-4 h-4" />
                              </button>
                            </div>
                            
                            <p className="text-xs text-muted-foreground line-clamp-1">{lead.address}</p>
                            
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge variant="outline" className="text-[10px] px-1.5 h-5 bg-green-50 text-green-700 border-green-200">
                                ${(lead.estimatedValue || 0).toLocaleString()}
                              </Badge>
                              {lead.issueType && (
                                <Badge variant="outline" className="text-[10px] px-1.5 h-5 capitalize">
                                  {lead.issueType}
                                </Badge>
                              )}
                            </div>
                            
                            <div className="pt-2 mt-2 border-t border-dashed border-border flex justify-between items-center">
                               <div className="flex gap-2 text-muted-foreground">
                                 {lead.phoneNumber && (
                                   <button className="hover:text-primary transition-colors">
                                     <Phone className="w-3 h-3" />
                                   </button>
                                 )}
                                 {lead.email && (
                                   <button className="hover:text-primary transition-colors">
                                     <Mail className="w-3 h-3" />
                                   </button>
                                 )}
                               </div>
                               <span className="text-[10px] text-muted-foreground">
                                 {lead.lastContactedAt 
                                   ? formatDistanceToNow(new Date(lead.lastContactedAt), { addSuffix: true })
                                   : formatDistanceToNow(new Date(lead.createdAt), { addSuffix: true })
                                 }
                               </span>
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
        )}
      </div>
    </Layout>
  );
}
