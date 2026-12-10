import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import type { Lead, LeadStatus, NewLeadInput } from '../types';

const STORAGE_KEY = 'aarjay_homes_leads_v1';

export const LEAD_STATUSES: LeadStatus[] = [
  'New',
  'Contacted',
  'Site Visit Scheduled',
  'Proposal Sent',
  'Won',
  'Archived',
];

const INITIAL_SEED_LEADS: Lead[] = [
  {
    id: 'INQ-2046',
    fullName: 'Arjun & Meera Nair',
    phone: '+91 98470 64218',
    email: 'arjun.nair@example.in',
    projectType: 'Custom Villa',
    plotLocation: 'Panampilly Nagar, 8 Cents',
    plotAreaSqFt: '3,900 sq.ft',
    budgetRange: '₹1.2 Crore – ₹2.0 Crore',
    message:
      'We own an 8-cent residential plot near Panampilly Nagar and would like a turnkey 4-bedroom contemporary white residence similar to your Panampilly Courtyard Villa.',
    status: 'New',
    source: 'Project Inquiry',
    referencedProject: 'Panampilly Courtyard Villa',
    createdAt: '2026-12-09T15:10:00.000Z',
    updatedAt: '2026-12-09T15:10:00.000Z',
    notes: [
      {
        id: 'note-2046-1',
        text: 'Lead captured from Panampilly Courtyard Villa detail modal. Ready for initial engineering consultation call.',
        author: 'System',
        createdAt: '2026-12-09T15:10:00.000Z',
        kind: 'status_change',
      },
    ],
  },
  {
    id: 'INQ-2045',
    fullName: 'Dr. Anitha Varghese',
    phone: '+91 94471 83015',
    email: 'anitha.varghese@example.in',
    projectType: 'Modern Bungalow',
    plotLocation: 'Edappally Toll, 10 Cents',
    plotAreaSqFt: '2,900 sq.ft',
    budgetRange: '₹75 Lakhs – ₹1.2 Crore',
    message:
      'Looking to build an elder-friendly single-story 3-bedroom home with a wide veranda, courtyard, and monsoon-proof flat/sloped roof.',
    status: 'Site Visit Scheduled',
    source: 'Website Form',
    createdAt: '2026-12-08T14:45:00.000Z',
    updatedAt: '2026-12-09T09:20:00.000Z',
    notes: [
      {
        id: 'note-2045-1',
        text: 'Spoke with Dr. Anitha. Verified clear plot access near Edappally and shared baseline turnkey specification sheet.',
        author: 'P. Nair',
        createdAt: '2026-12-08T17:15:00.000Z',
        kind: 'manual',
      },
      {
        id: 'note-2045-2',
        text: 'Plot inspection booked with Chief Engineer for Thursday at 10:30 AM to assess soil strata and road frontage.',
        author: 'P. Nair',
        createdAt: '2026-12-09T09:20:00.000Z',
        kind: 'manual',
      },
    ],
  },
  {
    id: 'INQ-2044',
    fullName: 'Mathew & Shiny Thomas',
    phone: '+91 98950 41209',
    email: 'mathew.thomas@example.in',
    projectType: 'Multi-Story Residence',
    plotLocation: 'Kakkanad Infopark Rd, 9 Cents',
    plotAreaSqFt: '4,350 sq.ft',
    budgetRange: '₹1.2 Crore – ₹2.0 Crore',
    message:
      'NRI family planning a 5-bedroom multi-generational duplex near Kakkanad with an independent ground-floor bedroom and solar-ready roof.',
    status: 'Proposal Sent',
    source: 'Website Form',
    createdAt: '2026-12-05T11:20:00.000Z',
    updatedAt: '2026-12-07T16:40:00.000Z',
    notes: [
      {
        id: 'note-2044-1',
        text: 'Reviewed survey sketch and Kochi Corporation setback clearances during office visit at Emgee Square.',
        author: 'A. Menon',
        createdAt: '2026-12-06T11:00:00.000Z',
        kind: 'manual',
      },
      {
        id: 'note-2044-2',
        text: 'Sent itemized turnkey BOQ proposal (₹1.62 Crore, 14-month milestone schedule). Client reviewing with family.',
        author: 'P. Nair',
        createdAt: '2026-12-07T16:40:00.000Z',
        kind: 'manual',
      },
    ],
  },
  {
    id: 'INQ-2043',
    fullName: 'Nikhil Krishnan',
    phone: '+91 97450 28911',
    email: 'nikhil.krishnan@example.in',
    projectType: 'Custom Villa',
    plotLocation: 'Aluva Bypass, 14 Cents',
    plotAreaSqFt: '4,400 sq.ft',
    budgetRange: '₹2.0 Crore – ₹3.5 Crore',
    message:
      'Saw your builds on @aarjayhomes2026 Instagram. Interested in a custom modern villa on our elevated Aluva plot with twin-car EV porch.',
    status: 'Contacted',
    source: 'Project Inquiry',
    referencedProject: 'Aluva River-View Estate',
    createdAt: '2026-12-04T09:30:00.000Z',
    updatedAt: '2026-12-05T13:05:00.000Z',
    notes: [
      {
        id: 'note-2043-1',
        text: 'Shared Aarjay Homes turnkey brochure and structural warranty summary on WhatsApp. Awaiting land survey copy.',
        author: 'A. Menon',
        createdAt: '2026-12-05T13:05:00.000Z',
        kind: 'manual',
      },
    ],
  },
  {
    id: 'INQ-2042',
    fullName: 'Rajeshwari & Vivek Pillai',
    phone: '+91 98460 77312',
    email: 'vivek.pillai@example.in',
    projectType: 'Multi-Story Residence',
    plotLocation: 'Maradu, 7 Cents',
    plotAreaSqFt: '3,300 sq.ft',
    budgetRange: '₹1.2 Crore – ₹2.0 Crore',
    message:
      'Ready to finalize architectural drawings and turnkey construction agreement for a 4-bedroom home on our Maradu plot.',
    status: 'Won',
    source: 'Admin Manual',
    createdAt: '2026-11-26T11:15:00.000Z',
    updatedAt: '2026-12-02T17:00:00.000Z',
    notes: [
      {
        id: 'note-2042-1',
        text: 'Design & engineering retainer signed at our M. G. Road office. Soil test team scheduled for Monday.',
        author: 'P. Nair',
        createdAt: '2026-12-02T17:00:00.000Z',
        kind: 'manual',
      },
    ],
  },
  {
    id: 'INQ-2041',
    fullName: 'Faisal Rahman',
    phone: '+91 95670 11904',
    email: 'faisal.rahman@example.in',
    projectType: 'Renovation & Extension',
    plotLocation: 'Tripunithura, 8.5 Cents',
    plotAreaSqFt: '1,650 sq.ft',
    budgetRange: '₹45 Lakhs – ₹75 Lakhs',
    message:
      'Planning a full structural first-floor extension and contemporary exterior facade elevation upgrade for our family home in Tripunithura.',
    status: 'New',
    source: 'Website Form',
    createdAt: '2026-12-09T11:05:00.000Z',
    updatedAt: '2026-12-09T11:05:00.000Z',
    notes: [],
  },
];

function loadInitialLeads(): Lead[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SEED_LEADS));
      return INITIAL_SEED_LEADS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as Lead[];
    }
  } catch {
    // Fall back to seed data if storage is unavailable
  }
  return INITIAL_SEED_LEADS;
}

function generateNextLeadId(existing: Lead[]): string {
  let maxNum = 2046;
  for (const lead of existing) {
    const match = /^INQ-(\d+)$/.exec(lead.id);
    if (match) {
      const n = Number(match[1]);
      if (n > maxNum) maxNum = n;
    }
  }
  return `INQ-${maxNum + 1}`;
}

export function useLeads() {
  const [leads, setLeads] = useState<Lead[]>(() => loadInitialLeads());
  const leadsRef = useRef<Lead[]>(leads);

  useEffect(() => {
    leadsRef.current = leads;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    } catch {
      // Ignore storage quota issues in restricted browsers
    }
  }, [leads]);

  const addLead = useCallback((input: NewLeadInput): Lead => {
    const now = new Date().toISOString();
    const id = generateNextLeadId(leadsRef.current);
    const createdLead: Lead = {
      id,
      fullName: input.fullName.trim(),
      phone: input.phone.trim(),
      email: input.email.trim(),
      projectType: input.projectType,
      plotLocation: input.plotLocation.trim() || 'Not specified',
      plotAreaSqFt: input.plotAreaSqFt.trim() || 'TBD',
      budgetRange: input.budgetRange,
      message: input.message.trim(),
      status: 'New',
      source: input.source ?? 'Website Form',
      referencedProject: input.referencedProject,
      createdAt: now,
      updatedAt: now,
      notes: input.referencedProject
        ? [
            {
              id: `note-${Date.now()}`,
              text: `Submitted inquiry referencing "${input.referencedProject}".`,
              author: 'System',
              createdAt: now,
              kind: 'status_change',
            },
          ]
        : [],
    };

    const nextLeads = [createdLead, ...leadsRef.current];
    leadsRef.current = nextLeads;
    setLeads(nextLeads);

    return createdLead;
  }, []);

  const updateLeadStatus = useCallback((leadId: string, nextStatus: LeadStatus, actor = 'Admin') => {
    const now = new Date().toISOString();
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== leadId || lead.status === nextStatus) return lead;
        const auditNote = {
          id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          text: `Pipeline status moved from ${lead.status} to ${nextStatus}.`,
          author: actor,
          createdAt: now,
          kind: 'status_change' as const,
        };
        return {
          ...lead,
          status: nextStatus,
          updatedAt: now,
          notes: [auditNote, ...lead.notes],
        };
      })
    );
  }, []);

  const addFollowUpNote = useCallback((leadId: string, text: string, author = 'P. Nair') => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = new Date().toISOString();
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== leadId) return lead;
        const note = {
          id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          text: trimmed,
          author: author.trim() || 'Admin',
          createdAt: now,
          kind: 'manual' as const,
        };
        return {
          ...lead,
          updatedAt: now,
          notes: [note, ...lead.notes],
        };
      })
    );
  }, []);

  const deleteNote = useCallback((leadId: string, noteId: string) => {
    const now = new Date().toISOString();
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== leadId) return lead;
        return {
          ...lead,
          updatedAt: now,
          notes: lead.notes.filter((n) => n.id !== noteId),
        };
      })
    );
  }, []);

  const deleteLead = useCallback((leadId: string) => {
    setLeads((prev) => prev.filter((lead) => lead.id !== leadId));
  }, []);

  const resetDemoLeads = useCallback(() => {
    setLeads(INITIAL_SEED_LEADS);
  }, []);

  const stats = useMemo(() => {
    const total = leads.length;
    const newCount = leads.filter((l) => l.status === 'New').length;
    const siteVisits = leads.filter((l) => l.status === 'Site Visit Scheduled').length;
    const proposals = leads.filter((l) => l.status === 'Proposal Sent').length;
    const won = leads.filter((l) => l.status === 'Won').length;
    const activeCount = leads.filter((l) => l.status !== 'Archived').length;
    const conversionRate = activeCount > 0 ? Math.round((won / activeCount) * 100) : 0;

    const countsByStatus: Record<LeadStatus, number> = {
      New: newCount,
      Contacted: leads.filter((l) => l.status === 'Contacted').length,
      'Site Visit Scheduled': siteVisits,
      'Proposal Sent': proposals,
      Won: won,
      Archived: leads.filter((l) => l.status === 'Archived').length,
    };

    return {
      total,
      newCount,
      siteVisits,
      proposals,
      won,
      activeCount,
      conversionRate,
      countsByStatus,
    };
  }, [leads]);

  return {
    leads,
    stats,
    addLead,
    updateLeadStatus,
    addFollowUpNote,
    deleteNote,
    deleteLead,
    resetDemoLeads,
  };
}
