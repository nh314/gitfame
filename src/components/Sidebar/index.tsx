import React from 'react';
import { NavLink } from 'react-router';
import { Blocks, ArrowLeftRight, Compass, History, Bookmark, Plus, GitBranch } from 'lucide-react';

type Props = {
  onNewComparison: () => void;
};

// Hoisted outside component to avoid recreation on every render
const navLinkClassName = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 px-3 py-2.5 text-on-surface-variant hover-surface transition-colors duration-150 rounded-lg relative ${isActive
    ? "bg-white text-on-surface font-semibold shadow-sm before:content-[''] before:absolute before:left-0 before:top-2 before:bottom-2 before:w-1 before:bg-primary before:rounded-r-full"
    : ""
  }`;

const Sidebar = ({ onNewComparison }: Props) => {
  return (
    <>
    <aside className="hidden lg:flex h-screen w-64 fixed left-0 top-0 bg-surface-container-low flex-col p-4 gap-2 font-body text-sm text-primary z-50 border-r border-outline-variant/10">
      <div className="flex items-center gap-3 px-2 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-on-primary">
          <Blocks size={20} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-on-surface font-headline leading-tight">GitFame</h2>
          <p className="text-[10px] text-on-surface-variant tracking-wider uppercase">Repository Intelligence</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1" aria-label="Primary navigation">
        <NavLink to="/" className={navLinkClassName}>
          <ArrowLeftRight size={20} />
          <span>Compare</span>
        </NavLink>
        <NavLink to="/explore" className={navLinkClassName}>
          <Compass size={20} />
          <span>Explore</span>
        </NavLink>
        <NavLink to="/history" className={navLinkClassName}>
          <History size={20} />
          <span>History</span>
        </NavLink>
        <NavLink to="/bookmarks" className={navLinkClassName}>
          <Bookmark size={20} />
          <span>Bookmarks</span>
        </NavLink>
      </nav>

      <button
        type="button"
        onClick={onNewComparison}
        className="w-full py-3 px-4 mt-4 bg-primary text-on-primary rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-sm hover:bg-primary-dim active:scale-[0.98] transition-all"
      >
        <Plus size={16} />
        New comparison
      </button>

      <div className="mt-auto border-t border-outline-variant/15 pt-4">
        <a href="https://github.com/nh314/gitfame" target="_blank" rel="noreferrer" className="flex items-center gap-3 px-3 py-2.5 text-on-surface-variant hover-surface transition-colors duration-150 rounded-lg">
          <GitBranch size={20} />
          <span>View on GitHub</span>
        </a>
      </div>
    </aside>
    <nav className="lg:hidden fixed bottom-0 inset-x-0 h-[72px] z-[60] bg-surface-container-lowest/95 backdrop-blur-md border-t border-outline-variant/20 flex items-stretch px-1 pb-[env(safe-area-inset-bottom)]" aria-label="Mobile navigation">
      <NavLink to="/" className={({ isActive }) => `flex min-w-0 flex-1 flex-col items-center justify-center gap-1 text-[10px] font-semibold ${isActive ? 'text-primary' : 'text-on-surface-variant'}`}><ArrowLeftRight size={20} /><span>Compare</span></NavLink>
      <NavLink to="/explore" className={({ isActive }) => `flex min-w-0 flex-1 flex-col items-center justify-center gap-1 text-[10px] font-semibold ${isActive ? 'text-primary' : 'text-on-surface-variant'}`}><Compass size={20} /><span>Explore</span></NavLink>
      <button type="button" onClick={onNewComparison} className="mx-2 mb-3 mt-2 w-12 h-12 self-center shrink-0 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg" aria-label="New comparison"><Plus size={22} /></button>
      <NavLink to="/history" className={({ isActive }) => `flex min-w-0 flex-1 flex-col items-center justify-center gap-1 text-[10px] font-semibold ${isActive ? 'text-primary' : 'text-on-surface-variant'}`}><History size={20} /><span>History</span></NavLink>
      <NavLink to="/bookmarks" className={({ isActive }) => `flex min-w-0 flex-1 flex-col items-center justify-center gap-1 text-[10px] font-semibold ${isActive ? 'text-primary' : 'text-on-surface-variant'}`}><Bookmark size={20} /><span>Saved</span></NavLink>
    </nav>
    </>
  );
};

export default Sidebar;
