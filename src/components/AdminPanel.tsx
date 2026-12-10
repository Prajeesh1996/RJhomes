import { useState, useMemo, useEffect, type FormEvent } from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  Inbox,
  Mail,
  Menu,
  MessageCircle,
  Pencil,
  Phone,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { BUDGET_RANGES, buildWhatsAppUrl } from '../data/projects';
import { LEAD_STATUSES } from '../hooks/useLeads';
import type { ProjectDraft } from '../hooks/useProjects';
import type {
  Lead,
  LeadStatus,
  NewLeadInput,
  ProjectCategory,
  ProjectItem,
  ProjectType,
} from '../types';
import { BrandMark } from './BrandMark';
import { ArchitecturalVisual } from './ArchitecturalVisual';
import { ProjectEditorModal } from './ProjectEditorModal';

interface AdminPanelProps {
  leads: Lead[];
  stats: {
    total: number;
    newCount: number;
    siteVisits: number;
    proposals: number;
    won: number;
    activeCount: number;
    conversionRate: number;
    countsByStatus: Record<LeadStatus, number>;
  };
  projects: ProjectItem[];
  projectStats: {
    total: number;
    villas: number;
    multiStory: number;
    bungalows: number;
  };
  onBackToSite: () => void;
  onAddLead: (input: NewLeadInput) => Lead;
  onUpdateStatus: (leadId: string, nextStatus: LeadStatus, actor?: string) => void;
  onAddNote: (leadId: string, text: string, author?: string) => void;
  onDeleteNote: (leadId: string, noteId: string) => void;
  onDeleteLead: (leadId: string) => void;
  onResetDemo: () => void;
  onAddProject: (draft: ProjectDraft) => ProjectItem;
  onUpdateProject: (id: string, draft: ProjectDraft) => void;
  onDeleteProject: (id: string) => void;
  onResetProjects: () => void;
}

type AdminTab = 'inquiries' | 'projects';
type StatusFilter = 'All' | LeadStatus;
type SortMode = 'newest' | 'updated' | 'pipeline';

const PROJECT_TYPES: ProjectType[] = [
  'Custom Villa',
  'Multi-Story Residence',
  'Modern Bungalow',
  'Renovation & Extension',
];

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Custom Villas',
  'Multi-Story',
  'Modern Bungalows',
];

function getStatusTextStyle(status: LeadStatus): string {
  switch (status) {
    case 'New':
      return 'text-[#1E40AF] font-semibold';
    case 'Contacted':
      return 'text-slate-700 font-medium';
    case 'Site Visit Scheduled':
      return 'text-[#B45309] font-semibold';
    case 'Proposal Sent':
      return 'text-[#0B2545] font-semibold';
    case 'Won':
      return 'text-[#15803D] font-semibold';
    case 'Archived':
      return 'text-slate-400 font-normal';
  }
}

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function AdminPanel({
  leads,
  stats,
  projects,
  projectStats,
  onBackToSite,
  onAddLead,
  onUpdateStatus,
  onAddNote,
  onDeleteNote,
  onDeleteLead,
  onResetDemo,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  onResetProjects,
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('inquiries');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Inquiries state
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('newest');
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(() => leads[0]?.id ?? null);
  const [noteText, setNoteText] = useState('');
  const [noteAuthor, setNoteAuthor] = useState('P. Nair');
  const [confirmDeleteLeadId, setConfirmDeleteLeadId] = useState<string | null>(null);

  // Projects Manager state
  const [projectSearch, setProjectSearch] = useState('');
  const [projectCategoryFilter, setProjectCategoryFilter] =
    useState<ProjectCategory>('All Projects');
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [confirmDeleteProjectId, setConfirmDeleteProjectId] = useState<string | null>(null);

  // Shared reset & toast state
  const [confirmReset, setConfirmReset] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Manual Lead Modal state
  const [manualModalOpen, setManualModalOpen] = useState(false);
  const [mName, setMName] = useState('');
  const [mPhone, setMPhone] = useState('');
  const [mEmail, setMEmail] = useState('');
  const [mType, setMType] = useState<ProjectType>('Custom Villa');
  const [mLocation, setMLocation] = useState('');
  const [mArea, setMArea] = useState('');
  const [mBudget, setMBudget] = useState(BUDGET_RANGES[1]);
  const [mMessage, setMMessage] = useState('');
  const [mError, setMError] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = leads.filter((lead) => {
      if (statusFilter !== 'All' && lead.status !== statusFilter) return false;
      if (!q) return true;
      return (
        lead.id.toLowerCase().includes(q) ||
        lead.fullName.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.plotLocation.toLowerCase().includes(q) ||
        lead.projectType.toLowerCase().includes(q) ||
        lead.message.toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    if (sortMode === 'newest') {
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortMode === 'updated') {
      sorted.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    } else {
      sorted.sort(
        (a, b) => LEAD_STATUSES.indexOf(a.status) - LEAD_STATUSES.indexOf(b.status)
      );
    }
    return sorted;
  }, [leads, statusFilter, searchQuery, sortMode]);

  const filteredProjects = useMemo(() => {
    const q = projectSearch.trim().toLowerCase();
    return projects.filter((proj) => {
      if (projectCategoryFilter !== 'All Projects' && proj.category !== projectCategoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        proj.title.toLowerCase().includes(q) ||
        proj.location.toLowerCase().includes(q) ||
        proj.category.toLowerCase().includes(q) ||
        proj.configuration.toLowerCase().includes(q) ||
        proj.summary.toLowerCase().includes(q)
      );
    });
  }, [projects, projectSearch, projectCategoryFilter]);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) ?? null,
    [leads, selectedLeadId]
  );

  const handleNoteSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !noteText.trim()) return;
    onAddNote(selectedLead.id, noteText, noteAuthor);
    setNoteText('');
    showToast(`Follow-up note added to ${selectedLead.id}`);
  };

  const handleManualLeadSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mName.trim().length < 2) {
      setMError('Enter the client full name.');
      return;
    }
    if (mPhone.replace(/\D/g, '').length < 10) {
      setMError('Enter a valid 10-digit phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mEmail.trim())) {
      setMError('Enter a valid email address.');
      return;
    }

    const created = onAddLead({
      fullName: mName,
      phone: mPhone,
      email: mEmail,
      projectType: mType,
      plotLocation: mLocation,
      plotAreaSqFt: mArea,
      budgetRange: mBudget,
      message: mMessage.trim() || 'Logged manually by Aarjay Homes coordinator.',
      source: 'Admin Manual',
    });

    setManualModalOpen(false);
    setMName('');
    setMPhone('');
    setMEmail('');
    setMLocation('');
    setMArea('');
    setMMessage('');
    setMError(null);
    setActiveTab('inquiries');
    setStatusFilter('All');
    setSelectedLeadId(created.id);
    showToast(`Manual inquiry ${created.id} created`);
  };

  const handleOpenAddProject = () => {
    setEditingProject(null);
    setProjectModalOpen(true);
  };

  const handleOpenEditProject = (project: ProjectItem) => {
    setEditingProject(project);
    setProjectModalOpen(true);
  };

  const handleSaveProject = (draft: ProjectDraft) => {
    if (editingProject) {
      onUpdateProject(editingProject.id, draft);
      showToast(`Updated "${draft.title}"`);
    } else {
      const created = onAddProject(draft);
      showToast(`Published "${created.title}" to portfolio`);
    }
    setProjectModalOpen(false);
    setEditingProject(null);
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <BrandMark className="w-6 h-4 text-[#0B2545] shrink-0" />
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-[#0B2545] truncate">Aarjay Homes</p>
            <p className="text-[11px] font-mono text-slate-500">Admin Console</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden p-1.5 text-slate-500 hover:text-[#0B2545] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav aria-label="Admin workspace navigation" className="flex-1 overflow-y-auto p-3 space-y-5">
        {/* Primary Sections */}
        <div className="space-y-1">
          <p className="px-3 pt-1 pb-1 text-[11px] font-mono text-slate-400">Workspace</p>
          <button
            type="button"
            onClick={() => {
              setActiveTab('inquiries');
              setConfirmReset(false);
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors cursor-pointer ${
              activeTab === 'inquiries'
                ? 'bg-[#0B2545] text-white font-medium'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <span className="inline-flex items-center gap-2 truncate">
              <Inbox className="w-4 h-4 shrink-0" />
              <span>Inquiries</span>
            </span>
            <span className="font-mono tabular-nums text-xs opacity-80">{stats.total}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('projects');
              setConfirmReset(false);
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors cursor-pointer ${
              activeTab === 'projects'
                ? 'bg-[#0B2545] text-white font-medium'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <span className="inline-flex items-center gap-2 truncate">
              <Building2 className="w-4 h-4 shrink-0" />
              <span>Projects</span>
            </span>
            <span className="font-mono tabular-nums text-xs opacity-80">{projectStats.total}</span>
          </button>
        </div>

        {/* Contextual Queue / Category Filter */}
        {activeTab === 'inquiries' ? (
          <div className="space-y-1 pt-2 border-t border-slate-100">
            <p className="px-3 pt-1 pb-1 text-[11px] font-mono text-slate-400">Pipeline Queues</p>
            <button
              type="button"
              onClick={() => {
                setStatusFilter('All');
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-1.5 text-xs rounded-md transition-colors cursor-pointer ${
                statusFilter === 'All'
                  ? 'bg-[#EFF6FF] text-[#1E40AF] font-semibold'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span className="truncate">All Inquiries</span>
              <span className="font-mono tabular-nums">{stats.total}</span>
            </button>

            {LEAD_STATUSES.map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    setStatusFilter(status);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-1.5 text-xs rounded-md transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EFF6FF] text-[#1E40AF] font-semibold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">{status}</span>
                  <span className="font-mono tabular-nums">{stats.countsByStatus[status]}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-1 pt-2 border-t border-slate-100">
            <p className="px-3 pt-1 pb-1 text-[11px] font-mono text-slate-400">
              Portfolio Categories
            </p>
            {PROJECT_CATEGORIES.map((category) => {
              const active = projectCategoryFilter === category;
              const count =
                category === 'All Projects'
                  ? projectStats.total
                  : category === 'Custom Villas'
                  ? projectStats.villas
                  : category === 'Multi-Story'
                  ? projectStats.multiStory
                  : projectStats.bungalows;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setProjectCategoryFilter(category);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-1.5 text-xs rounded-md transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EFF6FF] text-[#1E40AF] font-semibold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">{category}</span>
                  <span className="font-mono tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>
        )}
      </nav>

      <div className="p-3 border-t border-slate-200 space-y-2">
        {confirmReset ? (
          <div className="p-2.5 bg-[#F8FAFC] border border-slate-200 rounded-md space-y-2">
            <p className="text-xs text-slate-700">
              {activeTab === 'inquiries' ? 'Restore sample leads?' : 'Restore default projects?'}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (activeTab === 'inquiries') {
                    onResetDemo();
                    setStatusFilter('All');
                    setSearchQuery('');
                    showToast('Sample inquiries restored');
                  } else {
                    onResetProjects();
                    setProjectCategoryFilter('All Projects');
                    setProjectSearch('');
                    showToast('Default projects restored');
                  }
                  setConfirmReset(false);
                }}
                className="flex-1 py-1.5 text-xs font-semibold text-white bg-[#0B2545] hover:bg-[#1E40AF] rounded cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="flex-1 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="w-full inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-600 hover:text-[#0B2545] hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>
              {activeTab === 'inquiries' ? 'Reset Sample Leads' : 'Reset Default Projects'}
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={onBackToSite}
          className="w-full inline-flex items-center gap-2 px-3 py-2.5 text-xs font-semibold text-[#0B2545] bg-[#F8FAFC] hover:bg-slate-200/70 border border-slate-200 rounded-md transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
          <span>Back to Public Website</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[250px] shrink-0 sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-[#061529]/50 flex"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="w-[260px] h-full" onClick={(e) => e.stopPropagation()}>
            {renderSidebarContent()}
          </div>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract: Breadcrumb left, 1 primary CTA right */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#0B2545] hover:bg-slate-100 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm truncate">
              <span className="text-slate-400">Admin</span>
              <span className="text-slate-300">/</span>
              {activeTab === 'inquiries' ? (
                <>
                  <span className="text-slate-500">Inquiries</span>
                  <span className="text-slate-300">/</span>
                  <span className="font-display font-semibold text-[#0B2545] truncate">
                    {statusFilter === 'All' ? 'All Pipeline Leads' : statusFilter}
                  </span>
                </>
              ) : (
                <>
                  <span className="text-slate-500">Projects</span>
                  <span className="text-slate-300">/</span>
                  <span className="font-display font-semibold text-[#0B2545] truncate">
                    {projectCategoryFilter}
                  </span>
                </>
              )}
            </nav>
          </div>

          {activeTab === 'inquiries' ? (
            <button
              type="button"
              onClick={() => {
                setMError(null);
                setManualModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#0B2545] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Manual Lead</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleOpenAddProject}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#0B2545] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Project</span>
            </button>
          )}
        </header>

        {/* Main Viewport Content */}
        {activeTab === 'inquiries' ? (
          <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1440px] w-full mx-auto">
            {/* 4-Metric Unboxed KPI Summary Strip */}
            <section
              aria-label="Inquiry pipeline summary"
              className="bg-white border border-slate-200 rounded-lg grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200"
            >
              <div className="p-5">
                <p className="text-xs text-slate-500">Total Inquiries</p>
                <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-[#0B2545]">
                  {stats.total}
                </p>
                <p className="mt-1 text-xs text-slate-400">Stored in browser localStorage</p>
              </div>
              <div className="p-5">
                <p className="text-xs text-slate-500">New Unreviewed</p>
                <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-[#1E40AF]">
                  {stats.newCount}
                </p>
                <p className="mt-1 text-xs text-slate-400">Awaiting first coordinator call</p>
              </div>
              <div className="p-5">
                <p className="text-xs text-slate-500">Site Visits Scheduled</p>
                <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-[#B45309]">
                  {stats.siteVisits}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {stats.proposals} active proposal{stats.proposals === 1 ? '' : 's'} out
                </p>
              </div>
              <div className="p-5">
                <p className="text-xs text-slate-500">Won Conversion Rate</p>
                <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-[#15803D]">
                  {stats.conversionRate}%
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {stats.won} signed custom build{stats.won === 1 ? '' : 's'}
                </p>
              </div>
            </section>

            {/* Split Workspace: Inquiries Table + Lead Inspector */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              {/* Left/Center Table Area */}
              <div
                className={`${
                  selectedLead ? 'xl:col-span-7' : 'xl:col-span-12'
                } bg-white border border-slate-200 rounded-lg overflow-hidden`}
              >
                {/* Search & Sort Toolbar */}
                <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by client name, inquiry ID, location, phone..."
                      aria-label="Search inquiries"
                      className="w-full pl-9 pr-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#1E40AF]"
                    />
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <label htmlFor="admin-sort" className="text-xs text-slate-500 whitespace-nowrap">
                      Sort by
                    </label>
                    <select
                      id="admin-sort"
                      value={sortMode}
                      onChange={(e) => setSortMode(e.target.value as SortMode)}
                      className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-md text-slate-700 focus:outline-none focus:border-[#1E40AF]"
                    >
                      <option value="newest">Newest Received</option>
                      <option value="updated">Recently Updated</option>
                      <option value="pipeline">Pipeline Stage</option>
                    </select>
                  </div>
                </div>

                {/* Table or Empty State */}
                {filteredLeads.length === 0 ? (
                  <div className="p-12 text-center">
                    <p className="font-display text-base font-semibold text-[#0B2545]">
                      {leads.length === 0
                        ? 'No inquiries stored yet'
                        : 'No inquiries match your active filters'}
                    </p>
                    <p className="mt-1.5 text-sm text-slate-500 max-w-md mx-auto">
                      {leads.length === 0
                        ? 'Submit a lead from the Contact Us form, add one manually, or restore the sample inquiries.'
                        : 'Try clearing your search query or switching back to All Inquiries.'}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                      {leads.length > 0 ? (
                        <button
                          type="button"
                          onClick={() => {
                            setStatusFilter('All');
                            setSearchQuery('');
                          }}
                          className="px-4 py-2 text-xs font-semibold text-white bg-[#0B2545] hover:bg-[#1E40AF] rounded-md cursor-pointer"
                        >
                          Clear Filters
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => setManualModalOpen(true)}
                            className="px-4 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#0B2545] rounded-md cursor-pointer"
                          >
                            Add First Inquiry
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onResetDemo();
                              showToast('Sample inquiries restored');
                            }}
                            className="px-4 py-2 text-xs font-semibold text-[#0B2545] border border-slate-300 hover:border-[#0B2545] rounded-md cursor-pointer"
                          >
                            Restore Sample Leads
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 bg-[#F8FAFC] text-[11px] font-mono text-slate-500">
                          <th className="py-2.5 px-4 font-medium">ID</th>
                          <th className="py-2.5 px-4 font-medium">Client &amp; Plot</th>
                          <th className="py-2.5 px-4 font-medium">Project &amp; Budget</th>
                          <th className="py-2.5 px-4 font-medium">Status</th>
                          <th className="py-2.5 px-4 font-medium text-right">Notes</th>
                          <th className="py-2.5 px-4 font-medium text-right">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {filteredLeads.map((lead) => {
                          const isSelected = lead.id === selectedLeadId;
                          return (
                            <tr
                              key={lead.id}
                              onClick={() => {
                                setSelectedLeadId(lead.id);
                                setConfirmDeleteLeadId(null);
                              }}
                              className={`cursor-pointer transition-colors ${
                                isSelected ? 'bg-[#EFF6FF]' : 'hover:bg-[#F8FAFC]'
                              }`}
                            >
                              <td className="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap tabular-nums">
                                {lead.id}
                              </td>
                              <td className="py-3 px-4 min-w-[170px]">
                                <p className="font-medium text-[#0B2545] leading-snug">
                                  {lead.fullName}
                                </p>
                                <p className="text-xs text-slate-500 truncate max-w-[200px]">
                                  {lead.plotLocation}
                                </p>
                              </td>
                              <td className="py-3 px-4 min-w-[155px]">
                                <p className="text-xs font-medium text-slate-800 whitespace-nowrap">
                                  {lead.projectType}
                                </p>
                                <p className="text-xs font-mono text-slate-500 tabular-nums whitespace-nowrap">
                                  {lead.budgetRange}
                                </p>
                              </td>
                              <td className="py-3 px-4 whitespace-nowrap">
                                <span className={`text-xs ${getStatusTextStyle(lead.status)}`}>
                                  {lead.status}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-right font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                                {lead.notes.length}
                              </td>
                              <td className="py-3 px-4 text-right font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                                {formatShortDate(lead.createdAt)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Right Inquiry Inspector: Pipeline & Follow-Up Notes */}
              {selectedLead && (
                <aside
                  aria-label="Inquiry detail inspector"
                  className="xl:col-span-5 bg-white border border-slate-200 rounded-lg overflow-hidden"
                >
                  <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs font-mono text-slate-500 tabular-nums">
                        <span>{selectedLead.id}</span>
                        <span aria-hidden="true">·</span>
                        <span>{selectedLead.source}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatShortDate(selectedLead.createdAt)}</span>
                      </div>
                      <h2 className="mt-1 font-display text-lg font-bold text-[#0B2545] truncate">
                        {selectedLead.fullName}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedLeadId(null)}
                      aria-label="Close inquiry inspector"
                      className="w-8 h-8 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-[#0B2545] hover:bg-slate-100 cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-5 space-y-6">
                    {/* Quick Contact Actions */}
                    <div className="flex flex-wrap items-center gap-2 pb-5 border-b border-slate-100">
                      <a
                        href={`tel:${selectedLead.phone.replace(/[^\d+]/g, '')}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B2545] bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 rounded-md whitespace-nowrap"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span className="font-mono tabular-nums">{selectedLead.phone}</span>
                      </a>
                      <a
                        href={`mailto:${selectedLead.email}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B2545] bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 rounded-md whitespace-nowrap"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Email</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello ${selectedLead.fullName}, this is Aarjay Homes Pvt. Ltd. following up on your inquiry (${selectedLead.id}) regarding your ${selectedLead.projectType} in ${selectedLead.plotLocation}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#15803D] bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] rounded-md whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp Reply</span>
                      </a>
                    </div>

                    {/* Lead Status Pipeline Control */}
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <p className="text-xs font-semibold text-[#0B2545]">Lead Status Pipeline</p>
                        <span className={`text-xs ${getStatusTextStyle(selectedLead.status)}`}>
                          Current: {selectedLead.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                        {LEAD_STATUSES.map((stage) => {
                          const isCurrent = selectedLead.status === stage;
                          return (
                            <button
                              key={stage}
                              type="button"
                              onClick={() => {
                                if (isCurrent) return;
                                onUpdateStatus(selectedLead.id, stage, noteAuthor);
                                showToast(`Status updated to ${stage}`);
                              }}
                              className={`px-2.5 py-2 text-xs font-medium rounded-md border text-left transition-colors flex items-center justify-between gap-1 cursor-pointer ${
                                isCurrent
                                  ? 'bg-[#0B2545] text-white border-[#0B2545]'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#1E40AF] hover:text-[#0B2545]'
                              }`}
                            >
                              <span className="truncate">{stage}</span>
                              {isCurrent && <Check className="w-3.5 h-3.5 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Project Specifications Summary */}
                    <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-100 text-xs">
                      <div>
                        <p className="text-slate-400">Project Type</p>
                        <p className="mt-0.5 font-medium text-slate-900">
                          {selectedLead.projectType}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-400">Estimated Budget</p>
                        <p className="mt-0.5 font-mono font-medium text-slate-900 tabular-nums">
                          {selectedLead.budgetRange}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-400">Plot Location</p>
                        <p className="mt-0.5 font-medium text-slate-900">
                          {selectedLead.plotLocation}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-400">Approx. Built Area</p>
                        <p className="mt-0.5 font-mono font-medium text-slate-900 tabular-nums">
                          {selectedLead.plotAreaSqFt}
                        </p>
                      </div>
                    </div>

                    {/* Client Requirements */}
                    <div>
                      <p className="text-xs font-semibold text-[#0B2545] mb-1.5">
                        Client Inquiry Brief
                      </p>
                      {selectedLead.referencedProject && (
                        <p className="text-xs font-mono text-[#1E40AF] mb-1.5">
                          Referenced Model: {selectedLead.referencedProject}
                        </p>
                      )}
                      <p className="text-sm text-slate-700 leading-relaxed bg-[#F8FAFC] border border-slate-200/80 rounded-md p-3.5">
                        {selectedLead.message}
                      </p>
                    </div>

                    {/* Internal Follow-Up Notes */}
                    <div className="pt-2 border-t border-slate-200">
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-xs font-semibold text-[#0B2545]">
                          Internal Follow-Up Notes ({selectedLead.notes.length})
                        </p>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <label htmlFor="note-author" className="sr-only">
                            Coordinator name
                          </label>
                          <span>By:</span>
                          <input
                            id="note-author"
                            type="text"
                            value={noteAuthor}
                            onChange={(e) => setNoteAuthor(e.target.value)}
                            className="w-24 px-2 py-0.5 text-xs bg-[#F8FAFC] border border-slate-200 rounded text-slate-800 focus:outline-none focus:border-[#1E40AF]"
                          />
                        </div>
                      </div>

                      <form onSubmit={handleNoteSubmit} className="space-y-2.5 mb-4">
                        <textarea
                          rows={2}
                          value={noteText}
                          onChange={(e) => setNoteText(e.target.value)}
                          placeholder="Record call outcomes, soil test status, site visit dates, or BOQ revisions..."
                          aria-label="New internal follow-up note"
                          className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1E40AF] resize-y"
                        />
                        <div className="flex justify-end">
                          <button
                            type="submit"
                            disabled={!noteText.trim()}
                            className="px-4 py-1.5 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#0B2545] disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer"
                          >
                            Save Follow-Up Note
                          </button>
                        </div>
                      </form>

                      {selectedLead.notes.length === 0 ? (
                        <p className="text-xs text-slate-400 py-3">
                          No follow-up notes recorded yet. Add your first call or site inspection
                          log above.
                        </p>
                      ) : (
                        <ul className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
                          {selectedLead.notes.map((note) => (
                            <li
                              key={note.id}
                              className={`p-3 rounded-md border text-xs ${
                                note.kind === 'status_change'
                                  ? 'bg-[#F8FAFC] border-slate-200/70 text-slate-600'
                                  : 'bg-white border-slate-200 text-slate-800'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400 mb-1">
                                <span>
                                  {note.author} · {formatDateTime(note.createdAt)}
                                </span>
                                {note.kind !== 'status_change' && (
                                  <button
                                    type="button"
                                    onClick={() => onDeleteNote(selectedLead.id, note.id)}
                                    aria-label="Delete note"
                                    className="text-slate-400 hover:text-red-600 cursor-pointer"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                )}
                              </div>
                              <p className="leading-relaxed text-xs">{note.text}</p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Delete Inquiry Control */}
                    <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                      {confirmDeleteLeadId === selectedLead.id ? (
                        <div className="w-full flex items-center justify-between gap-3">
                          <span className="text-xs text-red-700 font-medium">
                            Permanently delete {selectedLead.id}?
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                const removedId = selectedLead.id;
                                onDeleteLead(removedId);
                                setSelectedLeadId(null);
                                setConfirmDeleteLeadId(null);
                                showToast(`Inquiry ${removedId} removed`);
                              }}
                              className="px-3 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded cursor-pointer"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteLeadId(null)}
                              className="px-3 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 rounded cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <span className="text-[11px] font-mono text-slate-400">
                            Updated {formatDateTime(selectedLead.updatedAt)}
                          </span>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteLeadId(selectedLead.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-red-600 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete Inquiry</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </aside>
              )}
            </div>
          </main>
        ) : (
          /* PROJECTS PORTFOLIO MANAGER WORKSPACE */
          <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1440px] w-full mx-auto">
            {/* 4-Metric Portfolio KPI Strip */}
            <section
              aria-label="Portfolio summary"
              className="bg-white border border-slate-200 rounded-lg grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200"
            >
              <div className="p-5">
                <p className="text-xs text-slate-500">Published Projects</p>
                <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-[#0B2545]">
                  {projectStats.total}
                </p>
                <p className="mt-1 text-xs text-slate-400">Live on public Projects showcase</p>
              </div>
              <div className="p-5">
                <p className="text-xs text-slate-500">Custom Villas</p>
                <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-[#1E40AF]">
                  {projectStats.villas}
                </p>
                <p className="mt-1 text-xs text-slate-400">Signature luxury residences</p>
              </div>
              <div className="p-5">
                <p className="text-xs text-slate-500">Multi-Story</p>
                <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-[#0B2545]">
                  {projectStats.multiStory}
                </p>
                <p className="mt-1 text-xs text-slate-400">Duplex &amp; compact-plot builds</p>
              </div>
              <div className="p-5">
                <p className="text-xs text-slate-500">Modern Bungalows</p>
                <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-[#15803D]">
                  {projectStats.bungalows}
                </p>
                <p className="mt-1 text-xs text-slate-400">Single-level &amp; courtyard plans</p>
              </div>
            </section>

            {/* Portfolio Table Container */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    placeholder="Search projects by title, Kochi location, category, or configuration..."
                    aria-label="Search projects"
                    className="w-full pl-9 pr-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#1E40AF]"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#F8FAFC] border border-slate-200 rounded-md overflow-x-auto">
                  {PROJECT_CATEGORIES.map((category) => {
                    const active = projectCategoryFilter === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setProjectCategoryFilter(category)}
                        className={`px-2.5 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0B2545] text-white'
                            : 'text-slate-600 hover:text-[#0B2545]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              {filteredProjects.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="font-display text-base font-semibold text-[#0B2545]">
                    {projects.length === 0
                      ? 'No portfolio projects published yet'
                      : 'No projects match your active filters'}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-500 max-w-md mx-auto">
                    {projects.length === 0
                      ? 'Publish a new custom residence or restore the default Ernakulam projects.'
                      : 'Clear your search query or switch back to All Projects.'}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    {projects.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          setProjectSearch('');
                          setProjectCategoryFilter('All Projects');
                        }}
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#0B2545] hover:bg-[#1E40AF] rounded-md cursor-pointer"
                      >
                        Clear Filters
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={handleOpenAddProject}
                          className="px-4 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#0B2545] rounded-md cursor-pointer"
                        >
                          Add First Project
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onResetProjects();
                            showToast('Default projects restored');
                          }}
                          className="px-4 py-2 text-xs font-semibold text-[#0B2545] border border-slate-300 hover:border-[#0B2545] rounded-md cursor-pointer"
                        >
                          Restore Default Projects
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-[#F8FAFC] text-[11px] font-mono text-slate-500">
                        <th className="py-2.5 px-4 font-medium">Project</th>
                        <th className="py-2.5 px-4 font-medium">Category &amp; Config</th>
                        <th className="py-2.5 px-4 font-medium">Built Area</th>
                        <th className="py-2.5 px-4 font-medium">Timeline</th>
                        <th className="py-2.5 px-4 font-medium text-right">Highlights</th>
                        <th className="py-2.5 px-4 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredProjects.map((project) => {
                        const confirmingDelete = confirmDeleteProjectId === project.id;
                        return (
                          <tr
                            key={project.id}
                            className="hover:bg-[#F8FAFC] transition-colors align-middle"
                          >
                            <td className="py-3 px-4 min-w-[260px]">
                              <div className="flex items-center gap-3.5">
                                <div className="w-16 h-12 rounded overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                                  <ArchitecturalVisual
                                    src={project.imageUrl}
                                    blueprintVariant={project.blueprintVariant}
                                    alt={project.title}
                                    title={project.title}
                                  />
                                </div>
                                <div className="min-w-0">
                                  <p className="font-display font-semibold text-[#0B2545] truncate max-w-[230px]">
                                    {project.title}
                                  </p>
                                  <p className="text-xs text-slate-500 truncate max-w-[230px]">
                                    {project.location}
                                    {project.featured ? ' · Featured' : ''}
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="py-3 px-4 min-w-[175px]">
                              <p className="text-xs font-medium text-[#0B2545] whitespace-nowrap">
                                {project.category}
                              </p>
                              <p className="text-xs text-slate-500 truncate max-w-[185px]">
                                {project.configuration}
                              </p>
                            </td>

                            <td className="py-3 px-4 font-mono text-xs text-slate-800 tabular-nums whitespace-nowrap">
                              {project.areaSqFt}
                            </td>

                            <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                              {project.durationMonths} · {project.completionYear}
                            </td>

                            <td className="py-3 px-4 text-right font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                              {project.highlights.length}
                            </td>

                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              {confirmingDelete ? (
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onDeleteProject(project.id);
                                      setConfirmDeleteProjectId(null);
                                      showToast(`Deleted "${project.title}"`);
                                    }}
                                    className="px-2.5 py-1 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded cursor-pointer"
                                  >
                                    Confirm
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteProjectId(null)}
                                    className="px-2.5 py-1 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <div className="inline-flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => handleOpenEditProject(project)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#0B2545] bg-[#F8FAFC] hover:bg-[#0B2545] hover:text-white border border-slate-200 hover:border-[#0B2545] rounded-md transition-colors cursor-pointer"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                    <span>Edit</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteProjectId(project.id)}
                                    aria-label={`Delete ${project.title}`}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-red-600 hover:bg-red-50 border border-slate-200 hover:border-red-200 rounded-md transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    <span>Delete</span>
                                  </button>
                                </div>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </main>
        )}
      </div>

      {/* Project Add / Edit Modal */}
      {projectModalOpen && (
        <ProjectEditorModal
          initialProject={editingProject}
          onClose={() => {
            setProjectModalOpen(false);
            setEditingProject(null);
          }}
          onSave={handleSaveProject}
        />
      )}

      {/* Add Manual Lead Modal */}
      {manualModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#061529]/60 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="manual-lead-title"
          onClick={() => setManualModalOpen(false)}
        >
          <div
            className="bg-white border border-slate-200 rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 id="manual-lead-title" className="font-display text-lg font-bold text-[#0B2545]">
                Log Manual Inquiry
              </h2>
              <button
                type="button"
                onClick={() => setManualModalOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 inline-flex items-center justify-center rounded text-slate-400 hover:text-[#0B2545] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleManualLeadSubmit} className="p-6 space-y-4">
              {mError && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">
                  {mError}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="m-name" className="block text-xs font-medium text-slate-700 mb-1">
                    Client Full Name *
                  </label>
                  <input
                    id="m-name"
                    type="text"
                    value={mName}
                    onChange={(e) => setMName(e.target.value)}
                    placeholder="e.g. Deepak Mathew"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF]"
                  />
                </div>
                <div>
                  <label htmlFor="m-phone" className="block text-xs font-medium text-slate-700 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="m-phone"
                    type="tel"
                    value={mPhone}
                    onChange={(e) => setMPhone(e.target.value)}
                    placeholder="+91 98470 55123"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="m-email" className="block text-xs font-medium text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    id="m-email"
                    type="email"
                    value={mEmail}
                    onChange={(e) => setMEmail(e.target.value)}
                    placeholder="client@example.in"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF]"
                  />
                </div>
                <div>
                  <label htmlFor="m-type" className="block text-xs font-medium text-slate-700 mb-1">
                    Project Type
                  </label>
                  <select
                    id="m-type"
                    value={mType}
                    onChange={(e) => setMType(e.target.value as ProjectType)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#1E40AF]"
                  >
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="m-loc" className="block text-xs font-medium text-slate-700 mb-1">
                    Plot Location
                  </label>
                  <input
                    id="m-loc"
                    type="text"
                    value={mLocation}
                    onChange={(e) => setMLocation(e.target.value)}
                    placeholder="Kakkanad, Kochi"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF]"
                  />
                </div>
                <div>
                  <label htmlFor="m-area" className="block text-xs font-medium text-slate-700 mb-1">
                    Built Area
                  </label>
                  <input
                    id="m-area"
                    type="text"
                    value={mArea}
                    onChange={(e) => setMArea(e.target.value)}
                    placeholder="3,600 sq.ft"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF]"
                  />
                </div>
                <div>
                  <label htmlFor="m-budget" className="block text-xs font-medium text-slate-700 mb-1">
                    Budget (INR)
                  </label>
                  <select
                    id="m-budget"
                    value={mBudget}
                    onChange={(e) => setMBudget(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#1E40AF]"
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="m-msg" className="block text-xs font-medium text-slate-700 mb-1">
                  Initial Brief / Notes
                </label>
                <textarea
                  id="m-msg"
                  rows={3}
                  value={mMessage}
                  onChange={(e) => setMMessage(e.target.value)}
                  placeholder="Summary of phone call or walk-in studio consultation..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setManualModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#0B2545] rounded-md transition-colors cursor-pointer"
                >
                  Create Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#0B2545] text-white text-xs font-medium px-4 py-2.5 rounded-md shadow-lg border border-white/10"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
