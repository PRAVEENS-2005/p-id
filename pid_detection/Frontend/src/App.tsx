import { Outlet, NavLink } from 'react-router-dom';
import { Bot, Upload, Eye, Database, GitBranch, Zap, Settings, FileText, Activity } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-purple-600 grid place-items-center text-white">
              <Bot className="h-4 w-4" />
            </div>
            <div className="font-semibold text-slate-900">P&ID → Digital Intelligence</div>
          </div>
          <div className="flex items-center gap-2">
            <a href="https://example.com" className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg hover:bg-slate-50">
              Docs
            </a>
            <button className="px-3 py-1.5 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700">
              New Project
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200 min-h-screen">
          <nav className="p-3">
            <div className="space-y-1">
              <SideLink to="/" icon={<Activity className="h-4 w-4" />}>Dashboard</SideLink>
              <SideLink to="/upload" icon={<Upload className="h-4 w-4" />}>Upload P&ID</SideLink>
              <SideLink to="/review" icon={<Eye className="h-4 w-4" />}>Review & Annotate</SideLink>
              <SideLink to="/data" icon={<Database className="h-4 w-4" />}>Data Model</SideLink>
              <SideLink to="/standards" icon={<GitBranch className="h-4 w-4" />}>Standards & Validation</SideLink>
              <SideLink to="/integrations" icon={<Zap className="h-4 w-4" />}>Integrations</SideLink>
              <SideLink to="/settings" icon={<Settings className="h-4 w-4" />}>Settings</SideLink>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>

      <footer className="border-t border-slate-100">
        <div className="px-4 py-6 text-sm text-slate-600">
          
        </div>
      </footer>
    </div>
  );
}

function SideLink({ to, icon, children }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors text-sm ${
          isActive 
            ? 'bg-purple-100 text-purple-700 font-medium' 
            : 'text-slate-700 hover:bg-slate-100'
        }`
      }
    >
      {icon}
      <span>{children}</span>
    </NavLink>
  );
}

// Dashboard component that shows when on the home route
export function Dashboard() {
  return (
    <div className="grid grid-cols-2 gap-4 max-w-4xl">
      {/* Upload & OCR */}
      <FeatureCard
        icon={<Upload className="h-6 w-6" />}
        title="Upload & OCR"
        description="Ingest scanned, PDF, or CAD exports"
        action="Start"
        actionStyle="primary"
      />

      {/* Vision & Symbols */}
      <FeatureCard
        icon={<Eye className="h-6 w-6" />}
        title="Vision & Symbols"
        description="Detect ISA/ISO symbols across styles"
        subtitle="Model-ready previews and overlays"
      />

      {/* Structured Output */}
      <FeatureCard
        icon={<FileText className="h-6 w-6" />}
        title="Structured Output"
        description="Export JSON / XML / CSV"
      />

      {/* Validation */}
      <FeatureCard
        icon={<GitBranch className="h-6 w-6" />}
        title="Validation"
        description="Flag missing labels and ambiguities"
      />

      {/* Connectivity Graph */}
      <FeatureCard
        icon={<Activity className="h-6 w-6" />}
        title="Connectivity Graph"
        description="Map lines, loops, and flow direction"
        fullWidth
      />
    </div>
  );
}

function FeatureCard({ icon, title, description, subtitle, action, actionStyle, fullWidth = false }) {
  return (
    <div className={`bg-white rounded-lg border border-slate-200 p-4 hover:shadow-md transition-shadow ${
      fullWidth ? 'col-span-2' : ''
    }`}>
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-lg bg-purple-100 text-purple-600 grid place-items-center flex-shrink-0">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-900 mb-1">{title}</h3>
          <p className="text-sm text-slate-600 mb-2">{description}</p>
          {subtitle && (
            <p className="text-xs text-slate-500 mb-3">{subtitle}</p>
          )}
          {action && (
            <button className={`px-3 py-1.5 text-sm rounded-lg font-medium ${
              actionStyle === 'primary' 
                ? 'bg-purple-600 text-white hover:bg-purple-700' 
                : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}>
              {action}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
