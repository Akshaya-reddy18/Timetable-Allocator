import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Settings2, 
  Users, 
  BookOpen, 
  GraduationCap,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";

// Pages
import Dashboard from './pages/Dashboard';
import InputWizard from './pages/InputWizard';
import TimetableView from './pages/TimetableView';

const SidebarLink = ({ to, icon: Icon, children }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:text-primary ${
          isActive 
            ? "bg-primary/10 text-primary" 
            : "text-muted-foreground hover:bg-muted"
        }`
      }
    >
      <Icon className="h-4 w-4" />
      {children}
    </NavLink>
  );
};

const Layout = ({ children }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location]);

  const SidebarContent = () => (
    <div className="flex h-full flex-col gap-4">
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
        <div className="flex items-center gap-2 font-semibold">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <CalendarDays className="h-5 w-5" />
          </div>
          <span className="">ChronoGen</span>
        </div>
      </div>
      <div className="flex-1">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
          <SidebarLink to="/" icon={LayoutDashboard}>Dashboard</SidebarLink>
          <SidebarLink to="/setup" icon={Settings2}>Configuration Wizard</SidebarLink>
          <SidebarLink to="/timetable" icon={CalendarDays}>Timetables</SidebarLink>
          
          <div className="my-4 border-t border-border/50 mx-2" />
          <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Resources
          </div>
          <SidebarLink to="/setup?tab=classes" icon={GraduationCap}>Classes</SidebarLink>
          <SidebarLink to="/setup?tab=subjects" icon={BookOpen}>Subjects</SidebarLink>
          <SidebarLink to="/setup?tab=faculty" icon={Users}>Faculty</SidebarLink>
        </nav>
      </div>
      <div className="mt-auto p-4">
        <div className="rounded-lg border bg-card p-4 shadow-sm">
          <h4 className="mb-2 text-sm font-semibold">Pro Tip</h4>
          <p className="text-xs text-muted-foreground">
            Use the Configuration Wizard to set up your constraints before generating.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <SidebarContent />
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0">
              <SidebarContent />
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1">
            {/* Breadcrumb-like header */}
            <div className="flex items-center text-sm text-muted-foreground">
              <span className="font-medium text-foreground">ChronoGen</span>
              <ChevronRight className="mx-2 h-4 w-4" />
              <span className="capitalize">{location.pathname === '/' ? 'Dashboard' : location.pathname.slice(1)}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
             <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                AD
             </div>
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background/50">
          {children}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/setup" element={<InputWizard />} />
          <Route path="/timetable" element={<TimetableView />} />
        </Routes>
      </Layout>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;
