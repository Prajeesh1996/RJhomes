import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Plus, Trash2, Upload, X } from 'lucide-react';
import type { ProjectItem, ProjectType } from '../types';
import type { ProjectDraft } from '../hooks/useProjects';
import { ArchitecturalVisual } from './ArchitecturalVisual';

interface ProjectEditorModalProps {
  initialProject: ProjectItem | null;
  onClose: () => void;
  onSave: (draft: ProjectDraft) => void;
}

const CATEGORIES: Array<ProjectItem['category']> = [
  'Custom Villas',
  'Multi-Story',
  'Modern Bungalows',
];

const PROJECT_TYPES: ProjectType[] = [
  'Custom Villa',
  'Multi-Story Residence',
  'Modern Bungalow',
  'Renovation & Extension',
];

const GALLERY_PRESETS = [
  {
    label: 'Contemporary Villa',
    url: '/src/assets/images/project_coastal_residence_1796528229779.jpg',
  },
  {
    label: 'Courtyard Duplex',
    url: '/src/assets/images/project_courtyard_duplex_1796528230094.jpg',
  },
  {
    label: 'Horizontal Bungalow',
    url: '/src/assets/images/project_minimalist_bungalow_1796528231497.jpg',
  },
  {
    label: 'River-View Estate',
    url: '/src/assets/images/project_hillside_estate_1796528232147.jpg',
  },
  {
    label: 'Signature Residence',
    url: '/src/assets/images/hero_custom_villa_1796528229501.jpg',
  },
];

type VisualMode = 'photo' | 'elevation-a' | 'elevation-b';

function categoryToDefaultType(category: ProjectItem['category']): ProjectType {
  switch (category) {
    case 'Custom Villas':
      return 'Custom Villa';
    case 'Multi-Story':
      return 'Multi-Story Residence';
    case 'Modern Bungalows':
      return 'Modern Bungalow';
  }
}

export function ProjectEditorModal({
  initialProject,
  onClose,
  onSave,
}: ProjectEditorModalProps) {
  const isEditing = Boolean(initialProject);

  const [title, setTitle] = useState(initialProject?.title ?? '');
  const [category, setCategory] = useState<ProjectItem['category']>(
    initialProject?.category ?? 'Custom Villas'
  );
  const [projectType, setProjectType] = useState<ProjectType>(
    initialProject?.projectType ?? 'Custom Villa'
  );
  const [location, setLocation] = useState(initialProject?.location ?? '');
  const [areaSqFt, setAreaSqFt] = useState(initialProject?.areaSqFt ?? '');
  const [completionYear, setCompletionYear] = useState(initialProject?.completionYear ?? '2026');
  const [durationMonths, setDurationMonths] = useState(
    initialProject?.durationMonths ?? '12 months'
  );
  const [configuration, setConfiguration] = useState(
    initialProject?.configuration ?? '4 Bed · 4 Bath · 2-Story'
  );
  const [summary, setSummary] = useState(initialProject?.summary ?? '');
  const [highlights, setHighlights] = useState<string[]>(
    initialProject?.highlights.length
      ? initialProject.highlights
      : ['Deep RCC pile foundation engineered for Kochi soil conditions']
  );
  const [newHighlight, setNewHighlight] = useState('');
  const [featured, setFeatured] = useState(Boolean(initialProject?.featured));

  const [visualMode, setVisualMode] = useState<VisualMode>(
    initialProject?.blueprintVariant ?? 'photo'
  );
  const [imageUrl, setImageUrl] = useState(
    initialProject?.imageUrl ?? GALLERY_PRESETS[0].url
  );
  const [error, setError] = useState<string | null>(null);
  const [uploadNote, setUploadNote] = useState<string | null>(null);

  const handleCategoryChange = (nextCat: ProjectItem['category']) => {
    setCategory(nextCat);
    if (!isEditing) {
      setProjectType(categoryToDefaultType(nextCat));
    }
  };

  const handleAddHighlight = () => {
    const trimmed = newHighlight.trim();
    if (!trimmed) return;
    setHighlights((prev) => [...prev, trimmed]);
    setNewHighlight('');
  };

  const handleUpdateHighlight = (idx: number, val: string) => {
    setHighlights((prev) => prev.map((item, i) => (i === idx ? val : item)));
  };

  const handleRemoveHighlight = (idx: number) => {
    setHighlights((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 1000;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const compressed = canvas.toDataURL('image/jpeg', 0.82);
          setImageUrl(compressed);
          setVisualMode('photo');
          setUploadNote(`Uploaded "${file.name}"`);
          setError(null);
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 3) {
      setError('Enter a project title (at least 3 characters).');
      return;
    }
    if (location.trim().length < 2) {
      setError('Enter the project location (e.g., Kakkanad, Kochi).');
      return;
    }
    if (areaSqFt.trim().length < 2) {
      setError('Enter the built-up area (e.g., 3,500 sq.ft).');
      return;
    }
    if (summary.trim().length < 15) {
      setError('Provide a short architectural summary (at least 15 characters).');
      return;
    }

    const cleanedHighlights = highlights.map((h) => h.trim()).filter(Boolean);
    if (newHighlight.trim()) {
      cleanedHighlights.push(newHighlight.trim());
    }

    const draft: ProjectDraft = {
      title,
      category,
      projectType,
      location,
      areaSqFt,
      completionYear: completionYear.trim() || '2026',
      durationMonths: durationMonths.trim() || '12 months',
      configuration: configuration.trim() || '4 Bed · 4 Bath',
      summary,
      highlights:
        cleanedHighlights.length > 0
          ? cleanedHighlights
          : ['Turnkey design and supervised construction by Aarjay Homes Pvt. Ltd.'],
      featured,
      ...(visualMode === 'photo'
        ? { imageUrl: imageUrl.trim() || GALLERY_PRESETS[0].url, blueprintVariant: undefined }
        : { imageUrl: undefined, blueprintVariant: visualMode }),
    };

    onSave(draft);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#061529]/65 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-editor-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-lg max-w-3xl w-full max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono text-slate-500">
              {isEditing ? `EDITING · ${initialProject?.id}` : 'NEW PORTFOLIO ENTRY'}
            </p>
            <h2 id="project-editor-title" className="font-display text-lg font-bold text-[#0B2545]">
              {isEditing ? 'Edit Project Details' : 'Add New Project'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project editor"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-[#0B2545] hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5">
              {error}
            </p>
          )}

          {/* Visual Preview & Selector */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start pb-5 border-b border-slate-200">
            <div className="md:col-span-5">
              <p className="text-xs font-medium text-slate-700 mb-2">Card Preview</p>
              <div className="aspect-[4/3] w-full rounded-md overflow-hidden border border-slate-200 bg-slate-100">
                <ArchitecturalVisual
                  src={visualMode === 'photo' ? imageUrl : undefined}
                  blueprintVariant={visualMode === 'photo' ? undefined : visualMode}
                  alt={title || 'Project preview'}
                  title={title || 'New Aarjay Homes Residence'}
                />
              </div>
            </div>

            <div className="md:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-slate-700">Project Visual Style</p>
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0B2545] bg-[#F8FAFC] hover:bg-slate-100 border border-slate-300 rounded-md cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="sr-only"
                  />
                </label>
              </div>

              {uploadNote && <p className="text-xs text-[#15803D]">{uploadNote}</p>}

              <div className="flex flex-wrap gap-1.5">
                {GALLERY_PRESETS.map((preset) => {
                  const active = visualMode === 'photo' && imageUrl === preset.url;
                  return (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => {
                        setVisualMode('photo');
                        setImageUrl(preset.url);
                        setUploadNote(null);
                      }}
                      className={`px-2.5 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0B2545] text-white border-[#0B2545]'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-[#1E40AF]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setVisualMode('elevation-a')}
                  className={`px-2.5 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
                    visualMode === 'elevation-a'
                      ? 'bg-[#0B2545] text-white border-[#0B2545]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[#1E40AF]'
                  }`}
                >
                  Blueprint: Elevation
                </button>
                <button
                  type="button"
                  onClick={() => setVisualMode('elevation-b')}
                  className={`px-2.5 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
                    visualMode === 'elevation-b'
                      ? 'bg-[#0B2545] text-white border-[#0B2545]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[#1E40AF]'
                  }`}
                >
                  Blueprint: Courtyard Plan
                </button>
              </div>
            </div>
          </div>

          {/* Core Identity Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="p-title" className="block text-xs font-medium text-slate-700 mb-1">
                Project Title *
              </label>
              <input
                id="p-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Palarivattom Courtyard Villa"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF]"
              />
            </div>

            <div>
              <label htmlFor="p-location" className="block text-xs font-medium text-slate-700 mb-1">
                Location *
              </label>
              <input
                id="p-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Palarivattom, Kochi"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="p-category" className="block text-xs font-medium text-slate-700 mb-1">
                Portfolio Category
              </label>
              <select
                id="p-category"
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value as ProjectItem['category'])}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="p-type" className="block text-xs font-medium text-slate-700 mb-1">
                Inquiry Form Build Type
              </label>
              <select
                id="p-type"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value as ProjectType)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF]"
              >
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Numeric Specifications */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label htmlFor="p-area" className="block text-xs font-medium text-slate-700 mb-1">
                Built Area *
              </label>
              <input
                id="p-area"
                type="text"
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(e.target.value)}
                placeholder="3,650 sq.ft"
                className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF]"
              />
            </div>

            <div>
              <label htmlFor="p-year" className="block text-xs font-medium text-slate-700 mb-1">
                Completion Year
              </label>
              <input
                id="p-year"
                type="text"
                value={completionYear}
                onChange={(e) => setCompletionYear(e.target.value)}
                placeholder="2026"
                className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF]"
              />
            </div>

            <div>
              <label htmlFor="p-duration" className="block text-xs font-medium text-slate-700 mb-1">
                Build Duration
              </label>
              <input
                id="p-duration"
                type="text"
                value={durationMonths}
                onChange={(e) => setDurationMonths(e.target.value)}
                placeholder="12 months"
                className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF]"
              />
            </div>

            <div>
              <label htmlFor="p-config" className="block text-xs font-medium text-slate-700 mb-1">
                Configuration
              </label>
              <input
                id="p-config"
                type="text"
                value={configuration}
                onChange={(e) => setConfiguration(e.target.value)}
                placeholder="4 Bed · 4 Bath"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF]"
              />
            </div>
          </div>

          {/* Summary */}
          <div>
            <label htmlFor="p-summary" className="block text-xs font-medium text-slate-700 mb-1">
              Architectural Overview *
            </label>
            <textarea
              id="p-summary"
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Describe the design approach, materials, ventilation, and site context..."
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1E40AF] resize-y"
            />
          </div>

          {/* Engineering Highlights */}
          <div className="space-y-2.5">
            <label className="block text-xs font-medium text-slate-700">
              Engineering &amp; Construction Highlights
            </label>

            <div className="space-y-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => handleUpdateHighlight(idx, e.target.value)}
                    aria-label={`Highlight ${idx + 1}`}
                    className="flex-1 px-3 py-1.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-[#1E40AF]"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveHighlight(idx)}
                    aria-label={`Remove highlight ${idx + 1}`}
                    className="w-8 h-8 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newHighlight}
                onChange={(e) => setNewHighlight(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddHighlight();
                  }
                }}
                placeholder="Add another structural or finishing highlight..."
                className="flex-1 px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:border-[#1E40AF]"
              />
              <button
                type="button"
                onClick={handleAddHighlight}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-[#0B2545] bg-[#F8FAFC] hover:bg-slate-200/70 border border-slate-200 rounded-md whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Line</span>
              </button>
            </div>
          </div>

          {/* Featured Checkbox + Actions */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 accent-[#1E40AF] rounded"
              />
              <span>Mark as featured portfolio residence</span>
            </label>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#0B2545] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                {isEditing ? 'Save Project Changes' : 'Publish Project'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
