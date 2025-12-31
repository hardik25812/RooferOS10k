import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Call, Lead, WeatherAlert } from "@shared/schema";

// Stats
export interface DashboardStats {
  callsAnswered: number;
  missedRecovered: number;
  inspectionsBooked: number;
  quotesSent: number;
  jobsWon: number;
  estimatedRevenue: number;
  reviewsCollected: number;
}

export function useStats() {
  return useQuery<DashboardStats>({
    queryKey: ["stats"],
    queryFn: async () => {
      const res = await fetch("/api/stats");
      if (!res.ok) throw new Error("Failed to fetch stats");
      return res.json();
    },
  });
}

// Calls
export function useCalls(limit?: number) {
  return useQuery<Call[]>({
    queryKey: ["calls", limit],
    queryFn: async () => {
      const url = limit ? `/api/calls?limit=${limit}` : "/api/calls";
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch calls");
      return res.json();
    },
  });
}

export function useCall(id: string) {
  return useQuery<Call>({
    queryKey: ["call", id],
    queryFn: async () => {
      const res = await fetch(`/api/calls/${id}`);
      if (!res.ok) throw new Error("Failed to fetch call");
      return res.json();
    },
    enabled: !!id,
  });
}

export function useCreateCall() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (call: Omit<Call, "id" | "userId" | "createdAt">) => {
      const res = await fetch("/api/calls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(call),
      });
      if (!res.ok) throw new Error("Failed to create call");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["calls"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

// Leads
export function useLeads() {
  return useQuery<Lead[]>({
    queryKey: ["leads"],
    queryFn: async () => {
      const res = await fetch("/api/leads");
      if (!res.ok) throw new Error("Failed to fetch leads");
      return res.json();
    },
  });
}

export function useLead(id: string) {
  return useQuery<Lead>({
    queryKey: ["lead", id],
    queryFn: async () => {
      const res = await fetch(`/api/leads/${id}`);
      if (!res.ok) throw new Error("Failed to fetch lead");
      return res.json();
    },
    enabled: !!id,
  });
}

export function useCreateLead() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (lead: Omit<Lead, "id" | "userId" | "createdAt" | "updatedAt">) => {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!res.ok) throw new Error("Failed to create lead");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

export function useUpdateLead() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Lead> }) => {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update lead");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

export function useDeleteLead() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/leads/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete lead");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

// Weather Alerts
export function useWeatherAlerts() {
  return useQuery<WeatherAlert[]>({
    queryKey: ["weatherAlerts"],
    queryFn: async () => {
      const res = await fetch("/api/weather-alerts");
      if (!res.ok) throw new Error("Failed to fetch weather alerts");
      return res.json();
    },
  });
}

export function useCreateWeatherAlert() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (alert: Omit<WeatherAlert, "id" | "userId" | "createdAt">) => {
      const res = await fetch("/api/weather-alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(alert),
      });
      if (!res.ok) throw new Error("Failed to create weather alert");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["weatherAlerts"] });
    },
  });
}

export function useLaunchCampaign() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, contactsTargeted }: { id: string; contactsTargeted: number }) => {
      const res = await fetch(`/api/weather-alerts/${id}/launch-campaign`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contactsTargeted }),
      });
      if (!res.ok) throw new Error("Failed to launch campaign");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["weatherAlerts"] });
    },
  });
}
