import { useState } from "react";
import {
  Home,
  UserRound,
  Code2,
  BriefcaseBusiness,
  FolderGit2,
  Award,
  Mail,
  Download,
  Menu,
  X,
  ArrowUpRight,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "#home", icon: Home },
  { name: "About", href: "#about", icon: UserRound },
  { name: "Skills", href: "#skills", icon: Code2 },
  { name: "Experience", href: "#experience", icon: BriefcaseBusiness },
  { name: "Projects", href: "#projects", icon: FolderGit2 },
  { name: "Certificates", href: "#certificates", icon: Award },
];

const RESUME_URL =
  "https://drive.google.com/file/d/1fX0L5Q0AmVd0JH0StOCcHhwQZXLUHOba/view?usp=drive_link";

const SidebarComponent = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  const handleNavigation = (name: string) => {
    setActiveLink(name);
    setMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="fixed top-0 z-40 flex w-full items-center justify-between border-b border-white/10 bg-slate-950 px-5 py-4 lg:hidden">
        <a href="#home" className="text-xl font-bold text-white">
          Smruti<span className="text-violet-400">.dev</span>
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-white hover:bg-white/10"
          aria-label="Toggle sidebar"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
     className={`fixed inset-y-0 left-0 z-50 flex flex-col
    overflow-y-auto overscroll-contain scroll-smooth
    scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent
    border-r border-white/10 bg-slate-950 px-4 py-6
    transition-all duration-300 ease-in-out
    ${collapsed ? "w-20" : "w-[270px]"}
    ${menuOpen ? "translate-x-0" : "-translate-x-full"}
    lg:translate-x-0`}
      >
        {/* Collapse Toggle */}
        <div
          className={`mb-7 flex items-center ${
            collapsed ? "justify-center" : "justify-between"
          }`}
        >
          {!collapsed && (
            <a href="#home" className="text-xl font-bold text-white">
              Smruti<span className="text-violet-400">.dev</span>
            </a>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white lg:block"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <PanelLeftOpen size={21} />
            ) : (
              <PanelLeftClose size={21} />
            )}
          </button>
        </div>

        {/* Profile */}
        <div
          className={`flex flex-col items-center border-b border-white/10 pb-6 ${
            collapsed ? "gap-0" : ""
          }`}
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-violet-500 bg-violet-500/15 text-2xl font-bold text-violet-400">
            S
          </div>

          {!collapsed && (
            <>
              <h2 className="mt-3 text-center text-base font-bold text-white">
                Smruti Ranjan Sahoo
              </h2>

              <p className="mt-1 text-center text-xs text-violet-400">
                MERN Stack Developer
              </p>

              <div className="mt-3 flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-xs text-emerald-400">
                  Open to Opportunities
                </span>
              </div>
            </>
          )}
        </div>

        {/* Navigation */}
        <div className="mt-7 flex-1">
          {!collapsed && (
            <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-[2px] text-slate-500">
              Main Menu
            </p>
          )}

          <nav className="space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeLink === link.name;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleNavigation(link.name)}
                  title={collapsed ? link.name : undefined}
                  className={`group relative flex items-center rounded-xl py-3 transition-all duration-200 ${
                    collapsed ? "justify-center px-0" : "gap-3 px-4"
                  } ${
                    isActive
                      ? "bg-violet-600/15 text-violet-400"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={20} className="shrink-0" />

                  {!collapsed && (
                    <>
                      <span className="text-sm font-medium">{link.name}</span>

                      {isActive && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-violet-400" />
                      )}
                    </>
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Social Links */}
        <div className="border-t border-white/10 pt-5">
          {!collapsed && (
            <p className="mb-4 px-2 text-[11px] font-semibold uppercase tracking-[2px] text-slate-500">
              Connect With Me
            </p>
          )}

          <div
            className={`flex items-center ${
              collapsed ? "flex-col" : "justify-center"
            } gap-3`}
          >
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              className="rounded-lg bg-white/5 p-2.5 text-slate-400 transition hover:bg-violet-500/20 hover:text-violet-400"
            >
              <FaGithub size={19} />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              className="rounded-lg bg-white/5 p-2.5 text-slate-400 transition hover:bg-violet-500/20 hover:text-violet-400"
            >
              <FaLinkedin size={19} />
            </a>

            <a
              href="mailto:your-email@example.com"
              title="Email"
              className="rounded-lg bg-white/5 p-2.5 text-slate-400 transition hover:bg-violet-500/20 hover:text-violet-400"
            >
              <Mail size={19} />
            </a>
          </div>

          {/* Resume */}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="View Resume"
            className={`mt-5 flex items-center justify-center gap-2 rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 ${
              collapsed ? "px-2" : "px-4"
            }`}
          >
            <Download size={17} />
            {!collapsed && "View Resume"}
            {!collapsed && <ArrowUpRight size={15} />}
          </a>
        </div>
      </aside>
    </>
  );
};

export default SidebarComponent;
