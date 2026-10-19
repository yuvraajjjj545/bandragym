import { useState, type ReactNode } from "react";
import {
  DataProviderContext,
  type AppDataProvider,
  type ContactMessage,
} from "@/lib/data-provider";

const ago = (days: number, hours = 0) =>
  new Date(Date.now() - (days * 24 + hours) * 3600_000).toISOString();

const SEED: ContactMessage[] = [
  { id: "m1", name: "Priya Raman", email: "priya.raman@example.com", subject: "Free first call this week?", inquiry_type: "General Question", message: "Hi, I've been feeling stuck at work and with anxiety lately. Is there any chance of a free first call this week? Evenings are best for me.", status: "new", created_at: ago(0, 2) },
  { id: "m2", name: "Marcus Bell", email: "marcus.bell@example.com", subject: "Couples therapy availability", inquiry_type: "General Question", message: "My partner and I are interested in couples sessions, ideally in person in Bandra. Do you have openings on weekends?", status: "new", created_at: ago(0, 6) },
  { id: "m3", name: "Sofia Alvarez", email: "sofia.alvarez@example.com", subject: "Sliding scale question", inquiry_type: "General Question", message: "I'm a grad student. Could you tell me more about how the sliding scale works and what documentation you need?", status: "new", created_at: ago(1, 3) },
  { id: "m4", name: "Jordan Kim", email: "jordan.kim@example.com", subject: "Spanish-speaking therapist", inquiry_type: "General Question", message: "Looking for a therapist who can work in Spanish for my mother. Is anyone on the team bilingual?", status: "new", created_at: ago(1, 9) },
  { id: "m5", name: "Hannah Weiss", email: "hannah@brooklynpaper.example", subject: "Interview for a piece on community care", inquiry_type: "Press / Media", message: "I'm writing a feature on community-rooted therapy practices in Bandra and would love 20 minutes with your founder.", status: "new", created_at: ago(2, 1) },
  { id: "m6", name: "Daniel Osei", email: "daniel.osei@example.com", subject: "Grief support group", inquiry_type: "General Question", message: "Do you run a grief group this season? I lost my father in the spring and would like to be around others going through it.", status: "read", created_at: ago(2, 7) },
  { id: "m7", name: "Lena Novak", email: "lena@quietyoga.example", subject: "Workshop collaboration", inquiry_type: "Collaboration", message: "We run a yoga studio nearby and would love to co-host a stress and burnout workshop with one of your clinicians.", status: "read", created_at: ago(3, 4) },
  { id: "m8", name: "Theo Grant", email: "theo.grant@example.com", subject: "Insurance and superbills", inquiry_type: "General Question", message: "Do you take insurance, or can you provide superbills for out-of-network reimbursement?", status: "read", created_at: ago(4, 2) },
  { id: "m9", name: "Aisha Mohammed", email: "aisha.m@example.com", subject: "Online sessions from New Jersey", inquiry_type: "General Question", message: "I live in Jersey City. Are your online sessions available to people outside New York?", status: "read", created_at: ago(5, 5) },
  { id: "m10", name: "Chris Duval", email: "chris.duval@example.com", subject: "Rescheduling my intake", inquiry_type: "Other", message: "Something came up on Thursday — could we move my intake call to early next week?", status: "read", created_at: ago(6, 1) },
  { id: "m11", name: "Mei Tanaka", email: "mei.tanaka@example.com", subject: "Queer-affirming care", inquiry_type: "General Question", message: "I'm looking for a queer-affirming therapist experienced with family estrangement. Who would you suggest?", status: "read", created_at: ago(7, 3) },
  { id: "m12", name: "Rafael Costa", email: "rafael@wellnesspod.example", subject: "Podcast guest invitation", inquiry_type: "Press / Media", message: "We host a mental health podcast and would love to feature one of your therapists talking about burnout.", status: "read", created_at: ago(9, 0) },
  { id: "m13", name: "Grace O'Neill", email: "grace.oneill@example.com", subject: "Teen therapy", inquiry_type: "General Question", message: "Do you see teenagers? My 16-year-old is open to talking to someone and we'd like in-person sessions.", status: "read", created_at: ago(11, 4) },
  { id: "m14", name: "Samuel Reyes", email: "samuel.reyes@example.com", subject: "Thank you", inquiry_type: "Other", message: "Just wanted to say thank you to Nia for the last few months. It has genuinely changed how I handle hard days.", status: "read", created_at: ago(13, 2) },
];

export function SeedDataProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ContactMessage[]>(SEED);

  const provider: AppDataProvider = {
    useProfile: () => ({
      data: { id: "demo", full_name: "Amara Okafor" },
      isLoading: false,
    }),
    useCreateContactMessage: () => ({
      mutate: (input) =>
        setMessages((list) => [
          { ...input, id: crypto.randomUUID(), status: "new", created_at: new Date().toISOString() },
          ...list,
        ]),
      isPending: false,
    }),
    useMessages: (filters) => ({
      data: messages.filter((m) =>
        filters.tab === "all" ? m.status !== "archived" : m.status === filters.tab,
      ),
      isLoading: false,
    }),
    useUpdateMessageStatus: () => ({
      mutate: ({ id, status }) =>
        setMessages((list) => list.map((m) => (m.id === id ? { ...m, status } : m))),
      isPending: false,
    }),
    useUpdateMember: () => ({
      mutate: ({ id, ...patch }) =>
        setMessages((list) => list.map((m) => (m.id === id ? { ...m, ...patch } : m))),
      isPending: false,
    }),
  };

  return (
    <DataProviderContext.Provider value={provider}>
      {children}
    </DataProviderContext.Provider>
  );
}
