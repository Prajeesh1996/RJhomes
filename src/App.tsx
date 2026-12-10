import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HomeSection } from './components/HomeSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AdminPanel } from './components/AdminPanel';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { useLeads } from './hooks/useLeads';
import { useProjects } from './hooks/useProjects';
import type { LeadPrefill, ProjectItem } from './types';

type ActiveView = 'public' | 'admin';

export default function App() {
  const [view, setView] = useState<ActiveView>('public');
  const [leadPrefill, setLeadPrefill] = useState<LeadPrefill | null>(null);

  const {
    leads,
    stats,
    addLead,
    updateLeadStatus,
    addFollowUpNote,
    deleteNote,
    deleteLead,
    resetDemoLeads,
  } = useLeads();

  const {
    projects,
    projectStats,
    addProject,
    updateProject,
    deleteProject,
    resetDemoProjects,
  } = useProjects();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenAdmin = () => {
    setView('admin');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackToSite = () => {
    setView('public');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleInquireProject = (project: ProjectItem) => {
    setLeadPrefill({
      projectType: project.projectType,
      referencedProject: project.title,
      message: `I am interested in building a custom residence similar to ${project.title} (${project.areaSqFt}, ${project.configuration}). Please share feasibility details and available consultation dates.`,
      nonce: Date.now(),
    });
    window.setTimeout(() => scrollToSection('contact'), 60);
  };

  if (view === 'admin') {
    return (
      <MotionConfig reducedMotion="user">
        <AdminPanel
          leads={leads}
          stats={stats}
          projects={projects}
          projectStats={projectStats}
          onBackToSite={handleBackToSite}
          onAddLead={addLead}
          onUpdateStatus={updateLeadStatus}
          onAddNote={addFollowUpNote}
          onDeleteNote={deleteNote}
          onDeleteLead={deleteLead}
          onResetDemo={resetDemoLeads}
          onAddProject={addProject}
          onUpdateProject={updateProject}
          onDeleteProject={deleteProject}
          onResetProjects={resetDemoProjects}
        />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900">
        <ScrollProgressBar />
        <Navbar
          onOpenAdmin={handleOpenAdmin}
          onBookConsultation={() => scrollToSection('contact')}
        />

        {/* Storytelling flow modeled on luxury Kerala turnkey architecture portals:
            Hero & Counters -> Turnkey Expertise -> Portfolio Showcase -> About, 5-Step Journey & Stories -> Contact & Leads */}
        <main>
          <HomeSection
            onBookConsultation={() => scrollToSection('contact')}
            onExploreProjects={() => scrollToSection('projects')}
          />
          <ProjectsSection projects={projects} onInquireProject={handleInquireProject} />
          <AboutSection />
          <ContactSection
            onSubmitLead={addLead}
            prefill={leadPrefill}
            onClearPrefill={() => setLeadPrefill(null)}
            onOpenAdmin={handleOpenAdmin}
          />
        </main>

        <Footer onOpenAdmin={handleOpenAdmin} />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}
