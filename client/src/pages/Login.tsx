import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Login() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(0);

  const handleLogin = () => {
    setStep(1);
  };

  const finishOnboarding = () => {
    setLocation("/dashboard");
  };

  if (step === 0) {
    return (
      <div className="min-h-screen bg-sidebar flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-2xl">
          <div className="p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
                 <span className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center text-white text-lg">R</span>
                 ROOFER<span className="text-primary">OS</span>
              </h1>
              <p className="text-slate-500 mt-2">The AI Operating System for Roofers</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                <input type="email" className="w-full p-3 border rounded-lg bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:outline-none" placeholder="owner@roofing.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
                <input type="password" className="w-full p-3 border rounded-lg bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:outline-none" placeholder="••••••••" />
              </div>
              
              <Button onClick={handleLogin} className="w-full h-12 text-lg font-bold shadow-lg shadow-primary/25 mt-4">
                Sign In
              </Button>
              
              <div className="text-center mt-4">
                <a href="#" className="text-sm text-muted-foreground hover:text-primary">Forgot password?</a>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 text-center text-sm text-muted-foreground border-t">
            Don't have an account? <a href="#" className="text-primary font-bold">Start Free Trial</a>
          </div>
        </div>
      </div>
    );
  }

  // Onboarding
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <h1 className="text-3xl font-display font-bold mb-2">Welcome to RooferOS</h1>
        <p className="text-muted-foreground mb-8">Let's get your business set up for AI automation. 5 minutes or less.</p>

        <div className="space-y-4">
          {[
            "Connect Business Phone Number",
            "Link Google Calendar",
            "Set Service Area & Radius",
            "Define Business Hours",
            "Enable AI Receptionist"
          ].map((item, i) => (
             <div key={i} className="flex items-center justify-between p-4 bg-card border rounded-lg shadow-sm">
                <div className="flex items-center gap-4">
                   <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${i < 3 ? 'bg-green-100 text-green-600' : 'bg-muted text-muted-foreground'}`}>
                      {i < 3 ? <Check className="w-5 h-5" /> : i + 1}
                   </div>
                   <span className={`font-medium ${i < 3 ? 'text-foreground' : 'text-muted-foreground'}`}>{item}</span>
                </div>
                {i < 3 ? (
                   <span className="text-sm text-green-600 font-medium">Connected</span>
                ) : (
                   <Button variant="outline" size="sm">Configure</Button>
                )}
             </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
           <Button onClick={finishOnboarding} className="h-12 px-8 text-lg gap-2">
             Go to Dashboard <ArrowRight className="w-5 h-5" />
           </Button>
        </div>
      </div>
    </div>
  );
}
