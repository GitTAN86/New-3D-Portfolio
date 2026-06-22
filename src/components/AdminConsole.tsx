import React, { useState } from 'react';
import { 
  Save, 
  RotateCcw, 
  Download, 
  Plus, 
  Trash2, 
  Lock, 
  User, 
  Layers, 
  Briefcase, 
  DollarSign, 
  Mail, 
  X, 
  Copy,
  Check
} from 'lucide-react';
import { INITIAL_PORTFOLIO_DATA } from '../data/portfolioData';
import type { PortfolioData } from '../data/portfolioData';

interface AdminConsoleProps {
  data: PortfolioData;
  onSave: (newData: PortfolioData) => void;
  onClose: () => void;
  onReset: () => void;
}

type TabType = 'hero' | 'about' | 'services' | 'projects' | 'pricing' | 'contact' | 'export';

export const AdminConsole: React.FC<AdminConsoleProps> = ({
  data,
  onSave,
  onClose,
  onReset,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<TabType>('hero');
  const [editedData, setEditedData] = useState<PortfolioData>(JSON.parse(JSON.stringify(data)));
  const [copied, setCopied] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.toLowerCase() === 'admin') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect passcode. Try "admin"');
    }
  };

  const handleSave = () => {
    onSave(editedData);
    // Show a temporary success alert or toast
    alert('Changes saved successfully and updated in real-time!');
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all data back to the default values? This will clear all your local customizations.')) {
      onReset();
      setEditedData(JSON.parse(JSON.stringify(INITIAL_PORTFOLIO_DATA)));
      alert('Data reset to default values.');
    }
  };

  // Helper function to update nested fields
  const updateHero = (field: keyof typeof editedData.hero, value: string) => {
    setEditedData((prev) => ({
      ...prev,
      hero: { ...prev.hero, [field]: value },
    }));
  };

  const updateAbout = (field: keyof typeof editedData.about, value: string) => {
    setEditedData((prev) => ({
      ...prev,
      about: { ...prev.about, [field]: value },
    }));
  };

  const updateContact = (field: keyof typeof editedData.contact, value: string) => {
    setEditedData((prev) => ({
      ...prev,
      contact: { ...prev.contact, [field]: value },
    }));
  };

  // Services management
  const updateService = (index: number, field: 'name' | 'desc', value: string) => {
    setEditedData((prev) => {
      const services = [...prev.services];
      services[index] = { ...services[index], [field]: value };
      return { ...prev, services };
    });
  };

  const addService = () => {
    setEditedData((prev) => {
      const nextNum = String(prev.services.length + 1).padStart(2, '0');
      return {
        ...prev,
        services: [
          ...prev.services,
          { num: nextNum, name: 'New Service', desc: 'Description of the service.' },
        ],
      };
    });
  };

  const removeService = (index: number) => {
    setEditedData((prev) => {
      const services = prev.services.filter((_, i) => i !== index).map((srv, idx) => ({
        ...srv,
        num: String(idx + 1).padStart(2, '0'),
      }));
      return { ...prev, services };
    });
  };

  // Projects management
  const updateProject = (index: number, field: 'name' | 'category', value: string) => {
    setEditedData((prev) => {
      const projects = [...prev.projects];
      projects[index] = { ...projects[index], [field]: value };
      return { ...prev, projects };
    });
  };

  const updateProjectImage = (index: number, imgKey: 'col1_1' | 'col1_2' | 'col2', value: string) => {
    setEditedData((prev) => {
      const projects = [...prev.projects];
      projects[index] = {
        ...projects[index],
        images: { ...projects[index].images, [imgKey]: value },
      };
      return { ...prev, projects };
    });
  };

  const addProject = () => {
    setEditedData((prev) => {
      const nextNum = String(prev.projects.length + 1).padStart(2, '0');
      return {
        ...prev,
        projects: [
          ...prev.projects,
          {
            num: nextNum,
            category: 'Personal',
            name: 'New Project Showcase',
            images: {
              col1_1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
              col1_2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
              col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
            },
          },
        ],
      };
    });
  };

  const removeProject = (index: number) => {
    setEditedData((prev) => {
      const projects = prev.projects.filter((_, i) => i !== index).map((proj, idx) => ({
        ...proj,
        num: String(idx + 1).padStart(2, '0'),
      }));
      return { ...prev, projects };
    });
  };

  // Pricing Tiers management
  const updatePriceTier = (index: number, field: 'service' | 'price' | 'timeframe', value: string) => {
    setEditedData((prev) => {
      const pricing = [...prev.pricing];
      pricing[index] = { ...pricing[index], [field]: value };
      return { ...prev, pricing };
    });
  };

  const updatePriceTierFeature = (tierIndex: number, featIndex: number, value: string) => {
    setEditedData((prev) => {
      const pricing = [...prev.pricing];
      const features = [...pricing[tierIndex].features];
      features[featIndex] = value;
      pricing[tierIndex] = { ...pricing[tierIndex], features };
      return { ...prev, pricing };
    });
  };

  const addPriceTierFeature = (tierIndex: number) => {
    setEditedData((prev) => {
      const pricing = [...prev.pricing];
      pricing[tierIndex] = {
        ...pricing[tierIndex],
        features: [...pricing[tierIndex].features, 'New feature detail'],
      };
      return { ...prev, pricing };
    });
  };

  const removePriceTierFeature = (tierIndex: number, featIndex: number) => {
    setEditedData((prev) => {
      const pricing = [...prev.pricing];
      const features = pricing[tierIndex].features.filter((_, i) => i !== featIndex);
      pricing[tierIndex] = { ...pricing[tierIndex], features };
      return { ...prev, pricing };
    });
  };

  const addPriceTier = () => {
    setEditedData((prev) => ({
      ...prev,
      pricing: [
        ...prev.pricing,
        {
          service: 'New Package Type',
          price: '$999+',
          timeframe: '3-5 business days',
          features: ['Feature element 1', 'Feature element 2'],
        },
      ],
    }));
  };

  const removePriceTier = (index: number) => {
    setEditedData((prev) => ({
      ...prev,
      pricing: prev.pricing.filter((_, i) => i !== index),
    }));
  };

  // Generate the formatted TypeScript file string for copy & paste
  const generateTSCode = () => {
    return `export interface ServiceItem {
  num: string;
  name: string;
  desc: string;
}

export interface ProjectImages {
  col1_1: string;
  col1_2: string;
  col2: string;
}

export interface ProjectData {
  num: string;
  category: string;
  name: string;
  images: ProjectImages;
}

export interface PriceTier {
  service: string;
  price: string;
  timeframe: string;
  features: string[];
}

export interface HeroData {
  title: string;
  portraitImage: string;
  portraitSize: string;
  description: string;
  titleFontSize: string;
  titleFontFamily: string;
}

export interface AboutData {
  title: string;
  bio: string;
  moonImage: string;
  shapeImage: string;
  legoImage: string;
  groupImage: string;
}

export interface ContactData {
  title: string;
  bio: string;
  email: string;
  emailLabel: string;
  twitterUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
}

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  services: ServiceItem[];
  projects: ProjectData[];
  pricing: PriceTier[];
  contact: ContactData;
}

export const INITIAL_PORTFOLIO_DATA: PortfolioData = ${JSON.stringify(editedData, null, 2)};

const STORAGE_KEY = 'portfolio_data_v1';

export function loadPortfolioData(): PortfolioData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to load portfolio data from localStorage:', e);
  }
  return INITIAL_PORTFOLIO_DATA;
}

export function savePortfolioData(data: PortfolioData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save portfolio data to localStorage:', e);
  }
}

export function resetPortfolioData(): PortfolioData {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to reset portfolio data:', e);
  }
  return INITIAL_PORTFOLIO_DATA;
}
`;
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generateTSCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(editedData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'portfolioData.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Sleek passcode screen
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 bg-[#0C0C0C] flex items-center justify-center z-50 p-4 font-sans select-none">
        <div className="w-full max-w-md bg-[#121212] border-2 border-[#D7E2EA]/10 p-8 rounded-3xl flex flex-col items-center gap-6 shadow-2xl relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-[#D7E2EA]/50 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="w-16 h-16 rounded-full bg-[#D7E2EA]/5 flex items-center justify-center border border-[#D7E2EA]/10">
            <Lock className="w-7 h-7 text-[#D7E2EA]" />
          </div>

          <div className="text-center">
            <h2 className="text-xl font-bold uppercase tracking-wider text-white">Admin Authentication</h2>
            <p className="text-xs text-[#D7E2EA]/50 mt-1">Enter passcode to access dashboard panel</p>
          </div>

          <form onSubmit={handleLogin} className="w-full flex flex-col gap-4 mt-2">
            <div className="flex flex-col gap-1.5">
              <input
                type="password"
                placeholder="Passcode (Default: admin)"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full bg-black/50 border border-[#D7E2EA]/20 focus:border-[#B600A8] focus:ring-1 focus:ring-[#B600A8] text-white py-3 px-4 rounded-xl text-center font-mono tracking-widest text-lg outline-none transition-all"
                autoFocus
              />
              {authError && <p className="text-red-500 text-xs text-center mt-1 font-medium">{authError}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-white text-black font-semibold uppercase tracking-wider text-sm rounded-xl hover:bg-[#D7E2EA] active:scale-[0.98] transition-all cursor-pointer"
            >
              Unlock Console
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard interface once unlocked
  return (
    <div className="fixed inset-0 bg-[#0C0C0C] z-50 flex overflow-hidden font-sans select-none text-[#D7E2EA]">
      {/* Sidebar navigation */}
      <aside className="w-72 border-r border-[#D7E2EA]/10 bg-[#121212] flex flex-col justify-between flex-shrink-0">
        <div>
          {/* Logo / Header */}
          <div className="p-6 border-b border-[#D7E2EA]/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#B600A8]/20 border border-[#B600A8] flex items-center justify-center font-bold text-sm text-[#D7E2EA]">
                A
              </div>
              <span className="font-semibold text-sm uppercase tracking-widest">Admin Desk</span>
            </div>
            <button 
              onClick={onClose}
              className="p-1 rounded-md text-[#D7E2EA]/40 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="p-4 flex flex-col gap-1.5">
            <button
              onClick={() => setActiveTab('hero')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left cursor-pointer ${
                activeTab === 'hero' ? 'bg-white text-black font-semibold' : 'hover:bg-white/5 text-[#D7E2EA]/60 hover:text-white'
              }`}
            >
              <User className="w-4 h-4" /> Hero Section
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left cursor-pointer ${
                activeTab === 'about' ? 'bg-white text-black font-semibold' : 'hover:bg-white/5 text-[#D7E2EA]/60 hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" /> About Section
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left cursor-pointer ${
                activeTab === 'services' ? 'bg-white text-black font-semibold' : 'hover:bg-white/5 text-[#D7E2EA]/60 hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" /> Services
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left cursor-pointer ${
                activeTab === 'projects' ? 'bg-white text-black font-semibold' : 'hover:bg-white/5 text-[#D7E2EA]/60 hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" /> Projects
            </button>
            <button
              onClick={() => setActiveTab('pricing')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left cursor-pointer ${
                activeTab === 'pricing' ? 'bg-white text-black font-semibold' : 'hover:bg-white/5 text-[#D7E2EA]/60 hover:text-white'
              }`}
            >
              <DollarSign className="w-4 h-4" /> Pricing Packages
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left cursor-pointer ${
                activeTab === 'contact' ? 'bg-white text-black font-semibold' : 'hover:bg-white/5 text-[#D7E2EA]/60 hover:text-white'
              }`}
            >
              <Mail className="w-4 h-4" /> Contact Details
            </button>
            <div className="border-t border-[#D7E2EA]/10 my-2" />
            <button
              onClick={() => setActiveTab('export')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left cursor-pointer ${
                activeTab === 'export' ? 'bg-[#B600A8] text-white font-semibold shadow-[0_0_15px_rgba(182,0,168,0.3)]' : 'hover:bg-white/5 text-[#D7E2EA]/60 hover:text-white'
              }`}
            >
              <Download className="w-4 h-4" /> Export Configuration
            </button>
          </nav>
        </div>

        {/* Footer controls inside sidebar */}
        <div className="p-4 border-t border-[#D7E2EA]/10 flex flex-col gap-2 bg-black/40">
          <button
            onClick={handleSave}
            className="w-full flex items-center justify-center gap-2 py-3 bg-white text-black hover:bg-[#D7E2EA] font-semibold uppercase tracking-wider text-xs rounded-xl active:scale-[0.98] transition-all cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" /> Save Changes
          </button>
          <button
            onClick={handleReset}
            className="w-full flex items-center justify-center gap-2 py-3 bg-[#1D1D1D] text-red-400 border border-red-500/20 hover:bg-red-950/20 hover:text-red-300 font-semibold uppercase tracking-wider text-xs rounded-xl active:scale-[0.98] transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Defaults
          </button>
        </div>
      </aside>

      {/* Main dashboard content workspace */}
      <main className="flex-grow flex flex-col h-full overflow-y-auto">
        <header className="px-8 py-6 border-b border-[#D7E2EA]/10 flex justify-between items-center bg-[#121212]/40 backdrop-blur-md sticky top-0 z-10">
          <h2 className="text-xl font-bold uppercase tracking-wider text-white">
            {activeTab === 'hero' && 'Hero Section Settings'}
            {activeTab === 'about' && 'About Section Settings'}
            {activeTab === 'services' && 'Manage Services'}
            {activeTab === 'projects' && 'Manage Stacking Projects'}
            {activeTab === 'pricing' && 'Manage Pricing Tiers'}
            {activeTab === 'contact' && 'Contact Details & Footer'}
            {activeTab === 'export' && 'Export Configuration Code'}
          </h2>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-[#D7E2EA]/20 hover:border-[#D7E2EA]/40 text-xs uppercase tracking-wider rounded-xl transition-all hover:bg-white/5 cursor-pointer"
            >
              Return To Website
            </button>
          </div>
        </header>

        <div className="p-8 max-w-4xl w-full flex-grow flex flex-col gap-6">
          {/* TAB 1: HERO SECTION */}
          {activeTab === 'hero' && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold">Hero Title (Headline)</label>
                <input
                  type="text"
                  value={editedData.hero.title}
                  onChange={(e) => updateHero('title', e.target.value)}
                  className="w-full bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-3.5 px-4 rounded-xl text-white outline-none transition-all font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold">Title Font Size</label>
                  <input
                    type="text"
                    value={editedData.hero.titleFontSize || ''}
                    placeholder="e.g. 14vw or 120px (leave blank for default)"
                    onChange={(e) => updateHero('titleFontSize', e.target.value)}
                    className="w-full bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-3.5 px-4 rounded-xl text-white outline-none transition-all font-mono"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold">Title Font Family</label>
                  <select
                    value={editedData.hero.titleFontFamily || 'inherit'}
                    onChange={(e) => updateHero('titleFontFamily', e.target.value)}
                    className="w-full bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-3.5 px-4 rounded-xl text-[#D7E2EA] outline-none transition-all font-semibold"
                  >
                    <option value="inherit">Inherit (Default)</option>
                    <option value="Inter">Inter (Clean Sans)</option>
                    <option value="Outfit">Outfit (Modern Rounded)</option>
                    <option value="Space Grotesk">Space Grotesk (Tech / Quirky)</option>
                    <option value="Syne">Syne (Bold / Creative)</option>
                    <option value="Montserrat">Montserrat (Classic Sans)</option>
                    <option value="Playfair Display">Playfair Display (Elegant Serif)</option>
                    <option value="Cinzel">Cinzel (Classical Roman Serif)</option>
                    <option value="Bebas Neue">Bebas Neue (Condensed Impact)</option>
                    <option value="Lobster">Lobster (Fun Script)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold">Portrait Image URL</label>
                  <input
                    type="text"
                    value={editedData.hero.portraitImage}
                    onChange={(e) => updateHero('portraitImage', e.target.value)}
                    className="w-full bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-3.5 px-4 rounded-xl text-white outline-none transition-all font-mono text-sm"
                  />
                  <p className="text-xs text-[#D7E2EA]/40">Use path <code>/src/assets/Bahman-Head-trasparent.png</code> or any URL.</p>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold">Portrait Base Width</label>
                  <input
                    type="text"
                    value={editedData.hero.portraitSize || ''}
                    placeholder="e.g. 520px or 40vw"
                    onChange={(e) => updateHero('portraitSize', e.target.value)}
                    className="w-full bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-3.5 px-4 rounded-xl text-white outline-none transition-all font-mono text-sm"
                  />
                  <p className="text-xs text-[#D7E2EA]/40">Leave blank for default responsive sizes.</p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold">Sub-Description (Bottom Left)</label>
                <textarea
                  value={editedData.hero.description}
                  onChange={(e) => updateHero('description', e.target.value)}
                  rows={4}
                  className="w-full bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-3.5 px-4 rounded-xl text-white outline-none transition-all leading-relaxed resize-none"
                />
              </div>
            </div>
          )}

          {/* TAB 2: ABOUT SECTION */}
          {activeTab === 'about' && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold">Section Heading</label>
                <input
                  type="text"
                  value={editedData.about.title}
                  onChange={(e) => updateAbout('title', e.target.value)}
                  className="w-full bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-3.5 px-4 rounded-xl text-white outline-none transition-all font-semibold"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold">Bio Paragraph (Animated Scroll Reveal)</label>
                <textarea
                  value={editedData.about.bio}
                  onChange={(e) => updateAbout('bio', e.target.value)}
                  rows={6}
                  className="w-full bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-3.5 px-4 rounded-xl text-white outline-none transition-all leading-relaxed"
                />
              </div>

              <div className="border-t border-[#D7E2EA]/10 pt-6">
                <h3 className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold mb-4">Decorative 3D Shapes & Assets</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase text-[#D7E2EA]/40">Top-Left Asset (Moon)</label>
                    <input
                      type="text"
                      value={editedData.about.moonImage}
                      onChange={(e) => updateAbout('moonImage', e.target.value)}
                      className="w-full bg-[#121212] border border-[#D7E2EA]/10 py-2.5 px-3 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase text-[#D7E2EA]/40">Bottom-Left Asset (Geo Shape)</label>
                    <input
                      type="text"
                      value={editedData.about.shapeImage}
                      onChange={(e) => updateAbout('shapeImage', e.target.value)}
                      className="w-full bg-[#121212] border border-[#D7E2EA]/10 py-2.5 px-3 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase text-[#D7E2EA]/40">Top-Right Asset (Lego block)</label>
                    <input
                      type="text"
                      value={editedData.about.legoImage}
                      onChange={(e) => updateAbout('legoImage', e.target.value)}
                      className="w-full bg-[#121212] border border-[#D7E2EA]/10 py-2.5 px-3 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase text-[#D7E2EA]/40">Bottom-Right Asset (Geo Composition)</label>
                    <input
                      type="text"
                      value={editedData.about.groupImage}
                      onChange={(e) => updateAbout('groupImage', e.target.value)}
                      className="w-full bg-[#121212] border border-[#D7E2EA]/10 py-2.5 px-3 rounded-lg text-xs font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SERVICES */}
          {activeTab === 'services' && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                {editedData.services.map((srv, idx) => (
                  <div 
                    key={idx} 
                    className="p-5 bg-[#121212] border border-[#D7E2EA]/10 rounded-2xl flex flex-col gap-4 relative group"
                  >
                    <button
                      onClick={() => removeService(idx)}
                      className="absolute top-4 right-4 p-1.5 text-red-500/60 hover:text-red-400 hover:bg-white/5 rounded-lg transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-white/5 border border-[#D7E2EA]/10 flex items-center justify-center font-mono font-bold text-xs">
                        {srv.num}
                      </span>
                      <input
                        type="text"
                        value={srv.name}
                        placeholder="Service Title"
                        onChange={(e) => updateService(idx, 'name', e.target.value)}
                        className="bg-transparent border-b border-[#D7E2EA]/10 focus:border-[#B600A8] py-1 px-2 text-white font-semibold outline-none flex-grow"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/40 font-bold">Description</label>
                      <textarea
                        value={srv.desc}
                        rows={2}
                        placeholder="Explain what this service provides..."
                        onChange={(e) => updateService(idx, 'desc', e.target.value)}
                        className="w-full bg-black/30 border border-[#D7E2EA]/10 focus:border-[#B600A8] py-2 px-3 rounded-lg text-sm text-[#D7E2EA] outline-none transition-all resize-none"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={addService}
                className="w-full py-4 border-2 border-dashed border-[#D7E2EA]/10 hover:border-[#D7E2EA]/30 text-sm uppercase tracking-wider font-semibold rounded-2xl flex items-center justify-center gap-2 hover:bg-white/5 active:scale-[0.99] transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add New Service
              </button>
            </div>
          )}

          {/* TAB 4: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-6">
                {editedData.projects.map((proj, idx) => (
                  <div 
                    key={idx} 
                    className="p-6 bg-[#121212] border border-[#D7E2EA]/10 rounded-2xl flex flex-col gap-4 relative group"
                  >
                    <button
                      onClick={() => removeProject(idx)}
                      className="absolute top-4 right-4 p-1.5 text-red-500/60 hover:text-red-400 hover:bg-white/5 rounded-lg transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex flex-row items-center gap-4 border-b border-[#D7E2EA]/5 pb-3">
                      <span className="w-8 h-8 rounded-lg bg-white/5 border border-[#D7E2EA]/10 flex items-center justify-center font-mono font-bold text-xs">
                        {proj.num}
                      </span>
                      <div className="flex-grow grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] uppercase tracking-widest text-[#D7E2EA]/40">Name</label>
                          <input
                            type="text"
                            value={proj.name}
                            onChange={(e) => updateProject(idx, 'name', e.target.value)}
                            className="bg-black/30 border border-[#D7E2EA]/10 focus:border-[#B600A8] py-1.5 px-3 rounded-lg text-white font-semibold outline-none"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] uppercase tracking-widest text-[#D7E2EA]/40">Category</label>
                          <input
                            type="text"
                            value={proj.category}
                            onChange={(e) => updateProject(idx, 'category', e.target.value)}
                            className="bg-black/30 border border-[#D7E2EA]/10 focus:border-[#B600A8] py-1.5 px-3 rounded-lg text-white font-semibold outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/40 font-bold">Project Showcases (Images/Gifs)</label>
                      <div className="grid grid-cols-1 gap-2.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono w-24 text-right text-[#D7E2EA]/50 flex-shrink-0">Left Upper:</span>
                          <input
                            type="text"
                            value={proj.images.col1_1}
                            onChange={(e) => updateProjectImage(idx, 'col1_1', e.target.value)}
                            className="flex-grow bg-black/30 border border-[#D7E2EA]/10 py-1.5 px-3 rounded-lg font-mono text-xs"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono w-24 text-right text-[#D7E2EA]/50 flex-shrink-0">Left Lower:</span>
                          <input
                            type="text"
                            value={proj.images.col1_2}
                            onChange={(e) => updateProjectImage(idx, 'col1_2', e.target.value)}
                            className="flex-grow bg-black/30 border border-[#D7E2EA]/10 py-1.5 px-3 rounded-lg font-mono text-xs"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono w-24 text-right text-[#D7E2EA]/50 flex-shrink-0">Right Hero:</span>
                          <input
                            type="text"
                            value={proj.images.col2}
                            onChange={(e) => updateProjectImage(idx, 'col2', e.target.value)}
                            className="flex-grow bg-black/30 border border-[#D7E2EA]/10 py-1.5 px-3 rounded-lg font-mono text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={addProject}
                className="w-full py-4 border-2 border-dashed border-[#D7E2EA]/10 hover:border-[#D7E2EA]/30 text-sm uppercase tracking-wider font-semibold rounded-2xl flex items-center justify-center gap-2 hover:bg-white/5 active:scale-[0.99] transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add New Project Card
              </button>
            </div>
          )}

          {/* TAB 5: PRICING */}
          {activeTab === 'pricing' && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-6">
                {editedData.pricing.map((tier, tIdx) => (
                  <div 
                    key={tIdx} 
                    className="p-6 bg-[#121212] border border-[#D7E2EA]/10 rounded-2xl flex flex-col gap-4 relative group"
                  >
                    <button
                      onClick={() => removePriceTier(tIdx)}
                      className="absolute top-4 right-4 p-1.5 text-red-500/60 hover:text-red-400 hover:bg-white/5 rounded-lg transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-[#D7E2EA]/5 pb-4">
                      <div className="flex flex-col gap-1">
                        <label className="text-[9px] uppercase tracking-widest text-[#D7E2EA]/40">Service Plan Name</label>
                        <input
                          type="text"
                          value={tier.service}
                          onChange={(e) => updatePriceTier(tIdx, 'service', e.target.value)}
                          className="bg-black/30 border border-[#D7E2EA]/10 focus:border-[#B600A8] py-1.5 px-3 rounded-lg text-white font-semibold outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[9px] uppercase tracking-widest text-[#D7E2EA]/40">Price (e.g. $1,200+)</label>
                        <input
                          type="text"
                          value={tier.price}
                          onChange={(e) => updatePriceTier(tIdx, 'price', e.target.value)}
                          className="bg-black/30 border border-[#D7E2EA]/10 focus:border-[#B600A8] py-1.5 px-3 rounded-lg text-white font-semibold outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[9px] uppercase tracking-widest text-[#D7E2EA]/40">Timeframe (e.g. 5-7 days)</label>
                        <input
                          type="text"
                          value={tier.timeframe}
                          onChange={(e) => updatePriceTier(tIdx, 'timeframe', e.target.value)}
                          className="bg-black/30 border border-[#D7E2EA]/10 focus:border-[#B600A8] py-1.5 px-3 rounded-lg text-white font-semibold outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/40 font-bold">Package Features</label>
                      <div className="flex flex-col gap-2">
                        {tier.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-2">
                            <input
                              type="text"
                              value={feat}
                              onChange={(e) => updatePriceTierFeature(tIdx, fIdx, e.target.value)}
                              className="flex-grow bg-black/30 border border-[#D7E2EA]/10 focus:border-[#B600A8] py-1 px-3.5 rounded-lg text-sm"
                            />
                            <button
                              onClick={() => removePriceTierFeature(tIdx, fIdx)}
                              className="p-1 hover:bg-white/5 rounded text-red-500 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                      <button
                        onClick={() => addPriceTierFeature(tIdx)}
                        className="mt-1 text-xs self-start text-[#B600A8] hover:underline flex items-center gap-1 font-semibold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add feature line
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={addPriceTier}
                className="w-full py-4 border-2 border-dashed border-[#D7E2EA]/10 hover:border-[#D7E2EA]/30 text-sm uppercase tracking-wider font-semibold rounded-2xl flex items-center justify-center gap-2 hover:bg-white/5 active:scale-[0.99] transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Pricing Tier Card
              </button>
            </div>
          )}

          {/* TAB 6: CONTACT */}
          {activeTab === 'contact' && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold">Connect Title</label>
                <input
                  type="text"
                  value={editedData.contact.title}
                  onChange={(e) => updateContact('title', e.target.value)}
                  className="w-full bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-3.5 px-4 rounded-xl text-white outline-none transition-all font-semibold"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold">Connect Sub-Description</label>
                <textarea
                  value={editedData.contact.bio}
                  onChange={(e) => updateContact('bio', e.target.value)}
                  rows={3}
                  className="w-full bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-3.5 px-4 rounded-xl text-white outline-none transition-all leading-relaxed resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold">Contact Email</label>
                  <input
                    type="text"
                    value={editedData.contact.email}
                    onChange={(e) => updateContact('email', e.target.value)}
                    className="w-full bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-3.5 px-4 rounded-xl text-white outline-none transition-all font-mono"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold">Email Display Label</label>
                  <input
                    type="text"
                    value={editedData.contact.emailLabel}
                    onChange={(e) => updateContact('emailLabel', e.target.value)}
                    className="w-full bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-3.5 px-4 rounded-xl text-white outline-none transition-all"
                  />
                </div>
              </div>

              <div className="border-t border-[#D7E2EA]/10 pt-6 flex flex-col gap-4">
                <h3 className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold">Social Media Profiles</h3>
                
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs w-24 font-semibold text-[#D7E2EA]/50 text-right">Twitter / X:</span>
                    <input
                      type="text"
                      value={editedData.contact.twitterUrl}
                      placeholder="https://twitter.com/username"
                      onChange={(e) => updateContact('twitterUrl', e.target.value)}
                      className="flex-grow bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-2.5 px-4 rounded-xl text-sm"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs w-24 font-semibold text-[#D7E2EA]/50 text-right">LinkedIn:</span>
                    <input
                      type="text"
                      value={editedData.contact.linkedinUrl}
                      placeholder="https://linkedin.com/in/username"
                      onChange={(e) => updateContact('linkedinUrl', e.target.value)}
                      className="flex-grow bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-2.5 px-4 rounded-xl text-sm"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs w-24 font-semibold text-[#D7E2EA]/50 text-right">Instagram:</span>
                    <input
                      type="text"
                      value={editedData.contact.instagramUrl}
                      placeholder="https://instagram.com/username"
                      onChange={(e) => updateContact('instagramUrl', e.target.value)}
                      className="flex-grow bg-[#121212] border border-[#D7E2EA]/10 focus:border-[#B600A8] py-2.5 px-4 rounded-xl text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: EXPORT */}
          {activeTab === 'export' && (
            <div className="flex flex-col gap-6 flex-grow">
              <div className="bg-[#121212] border border-[#D7E2EA]/10 p-5 rounded-2xl flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                <div className="flex flex-col gap-1 max-w-xl">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Overwrite portfolioData.ts</h4>
                  <p className="text-xs text-[#D7E2EA]/60 leading-relaxed">
                    Edits in the browser are temporary. To save them permanently so they are built into the site, copy the generated configuration code below and paste it to overwrite the contents of <code>src/data/portfolioData.ts</code>.
                  </p>
                </div>
                <div className="flex gap-2 flex-shrink-0 w-full md:w-auto">
                  <button
                    onClick={handleCopyCode}
                    className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 px-5 py-3 bg-white text-black font-semibold text-xs uppercase tracking-wider rounded-xl hover:bg-[#D7E2EA] transition-all cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-600" /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy Code
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleDownloadJSON}
                    className="flex-grow md:flex-grow-0 flex items-center justify-center gap-2 px-5 py-3 bg-[#1D1D1D] border border-[#D7E2EA]/20 hover:border-[#D7E2EA]/40 text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-white/5 transition-all cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> Download JSON
                  </button>
                </div>
              </div>

              <div className="flex-grow flex flex-col gap-2 relative">
                <label className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold">Generated TypeScript Code</label>
                <div className="w-full flex-grow bg-black/50 border border-[#D7E2EA]/10 rounded-2xl p-4 font-mono text-xs overflow-auto max-h-[450px] text-white/80 select-text">
                  <pre>{generateTSCode()}</pre>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
