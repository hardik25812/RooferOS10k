import { CloudRain, PhoneMissed, PhoneIncoming, FileCheck, DollarSign, Calendar, TrendingUp, AlertTriangle } from "lucide-react";

// Types
export interface CallLog {
  id: string;
  caller: string;
  number: string;
  time: string;
  duration: string;
  status: "answered" | "missed" | "voicemail";
  summary: string;
  intent: "lead" | "spam" | "vendor" | "existing_customer";
  booked: boolean;
}

export interface Lead {
  id: string;
  name: string;
  address: string;
  value: number;
  stage: "New" | "Contacted" | "Scheduled" | "Quoted" | "Won" | "Lost";
  lastContact: string;
  nextAction: string;
}

export interface WeatherAlert {
  id: string;
  type: "Hail" | "Wind" | "Storm";
  severity: "High" | "Medium" | "Low";
  location: string;
  date: string;
  description: string;
}

// Mock Data
export const stats = {
  callsAnswered: 42,
  missedRecovered: 8,
  inspectionsBooked: 12,
  quotesSent: 5,
  jobsWon: 3,
  revenue: 45200,
  reviews: 4
};

export const recentCalls: CallLog[] = [
  {
    id: "1",
    caller: "John Smith",
    number: "(555) 123-4567",
    time: "10:30 AM",
    duration: "2:45",
    status: "answered",
    summary: "Customer reporting a leak in the master bedroom after last night's rain.",
    intent: "lead",
    booked: true
  },
  {
    id: "2",
    caller: "Unknown",
    number: "(555) 987-6543",
    time: "9:15 AM",
    duration: "0:00",
    status: "missed",
    summary: "AI attempted callback. Left voicemail.",
    intent: "spam",
    booked: false
  },
  {
    id: "3",
    caller: "Sarah Jenkins",
    number: "(555) 456-7890",
    time: "Yesterday",
    duration: "4:12",
    status: "answered",
    summary: "Asking for a quote on full roof replacement. 2500 sqft home.",
    intent: "lead",
    booked: true
  },
  {
    id: "4",
    caller: "Home Depot",
    number: "(800) 555-0000",
    time: "Yesterday",
    duration: "1:30",
    status: "answered",
    summary: "Order ready for pickup.",
    intent: "vendor",
    booked: false
  }
];

export const leads: Lead[] = [
  {
    id: "1",
    name: "Michael Ross",
    address: "123 Maple Ave, Springfield",
    value: 12500,
    stage: "Quoted",
    lastContact: "2 hours ago",
    nextAction: "Follow up on quote"
  },
  {
    id: "2",
    name: "Karen White",
    address: "456 Oak Ln, Shelbyville",
    value: 800,
    stage: "Scheduled",
    lastContact: "Yesterday",
    nextAction: "Perform inspection"
  },
  {
    id: "3",
    name: "James Green",
    address: "789 Pine St, Capital City",
    value: 22000,
    stage: "New",
    lastContact: "10 mins ago",
    nextAction: "Call to schedule"
  },
  {
    id: "4",
    name: "Apex Apartments",
    address: "500 Main St, Springfield",
    value: 45000,
    stage: "Contacted",
    lastContact: "3 days ago",
    nextAction: "Send brochure"
  }
];

export const weatherAlerts: WeatherAlert[] = [
  {
    id: "1",
    type: "Hail",
    severity: "High",
    location: "North Springfield (Zip 65803)",
    date: "Today",
    description: "1.5 inch hail detected. High probability of roof damage."
  },
  {
    id: "2",
    type: "Wind",
    severity: "Medium",
    location: "Shelbyville Area",
    date: "Yesterday",
    description: "Gusts up to 60mph reported."
  }
];

export const revenueData = [
  { name: 'Mon', total: 12000 },
  { name: 'Tue', total: 18000 },
  { name: 'Wed', total: 15000 },
  { name: 'Thu', total: 24000 },
  { name: 'Fri', total: 32000 },
  { name: 'Sat', total: 28000 },
  { name: 'Sun', total: 10000 },
];
