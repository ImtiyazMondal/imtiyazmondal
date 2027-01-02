import { useEffect, useMemo, useRef, useState } from 'react';
import {
  FaSearch,
  FaHome,
  FaCode,
  FaFolderOpen,
  FaGraduationCap,
  FaEnvelope,
  FaSun,
  FaMoon,
  FaCopy,
  FaDownload,
  FaRocket,
  FaGithub,
  FaLinkedin,
  FaTimes
} from 'react-icons/fa';

function CommandPalette({
  isOpen,
  onClose,
  darkMode,
  particlesEnabled,
  onNavigate,
  onToggleTheme,
  onCopyEmail,
  onDownloadResume,
  onToggleParticles,
  onTriggerBurst
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const commands = useMemo(
    () => [
      {
        id: 'home',
        label: 'Go to Home',
        group: 'Navigate',
        shortcut: '1',
        icon: FaHome,
        action: () => onNavigate('home')
      },
      {
        id: 'skills',
        label: 'Go to Skills',
        group: 'Navigate',
        shortcut: '2',
        icon: FaCode,
        action: () => onNavigate('skills')
      },
      {
        id: 'projects',
        label: 'Go to Projects',
        group: 'Navigate',
        shortcut: '3',
        icon: FaFolderOpen,
        action: () => onNavigate('projects')
      },
      {
        id: 'education',
        label: 'Go to Education',
        group: 'Navigate',
        shortcut: '4',
        icon: FaGraduationCap,
        action: () => onNavigate('education')
      },
      {
        id: 'contact',
        label: 'Go to Contact',
        group: 'Navigate',
        shortcut: '5',
        icon: FaEnvelope,
        action: () => onNavigate('contact')
      },
      {
        id: 'theme',
        label: darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        group: 'Preferences',
        shortcut: 'T',
        icon: darkMode ? FaSun : FaMoon,
        action: onToggleTheme
      },
      {
        id: 'particles',
        label: particlesEnabled ? 'Pause Starfield' : 'Resume Starfield',
        group: 'Preferences',
        shortcut: 'P',
        icon: FaRocket,
        action: onToggleParticles
      },
      {
        id: 'burst',
        label: 'Trigger Warp Jump',
        group: 'Effects',
        shortcut: 'B',
        icon: FaRocket,
        action: onTriggerBurst
      },
      {
        id: 'copy-email',
        label: 'Copy Email Address',
        group: 'Actions',
        shortcut: null,
        icon: FaCopy,
        action: onCopyEmail
      },
      {
        id: 'resume',
        label: 'Download Resume (PDF)',
        group: 'Actions',
        shortcut: null,
        icon: FaDownload,
        action: onDownloadResume
      },
      {
        id: 'github',
        label: 'Open GitHub Profile',
        group: 'Links',
        shortcut: null,
        icon: FaGithub,
        action: () => window.open('https://github.com/ImtiyazMondal', '_blank', 'noopener,noreferrer')
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Links',
        shortcut: null,
        icon: FaLinkedin,
        action: () => window.open('https://www.linkedin.com/in/imtiyaz07', '_blank', 'noopener,noreferrer')
      }
    ],
    [
      darkMode,
      particlesEnabled,
      onNavigate,
      onToggleTheme,
      onToggleParticles,
      onTriggerBurst,
      onCopyEmail,
      onDownloadResume
    ]
  );

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(trimmed) ||
        cmd.group.toLowerCase().includes(trimmed)
    );
  }, [commands, query]);

  const safeActiveIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => window.clearTimeout(focusTimer);
  }, [isOpen]);

  const runCommand = (cmd) => {
    if (!cmd) return;
    onClose();
    setQuery('');
    setActiveIndex(0);
    cmd.action();
  };

  const handleClose = () => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[safeActiveIndex]) {
      e.preventDefault();
      runCommand(filtered[safeActiveIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center pt-[12vh] px-4 animate-fade-in-fast"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close command palette"
        onClick={handleClose}
        className="fixed inset-0 bg-black/55 backdrop-blur-sm cursor-default"
      />

      {/* Dialog Card */}
      <div
        onKeyDown={handleKeyDown}
        className={`relative z-10 w-full max-w-lg rounded-3xl border overflow-hidden shadow-2xl animate-gentle-pop ${
          darkMode
            ? 'bg-[#141522]/95 border-white/15 text-white shadow-black/60'
            : 'bg-white/95 border-indigo-200/80 text-gray-900 shadow-indigo-200/60'
        }`}
      >
        {/* Top gradient hairline */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#A5A0FF] to-cyan-400/80" />

        {/* Search Input */}
        <div
          className={`flex items-center gap-3 px-5 py-4 border-b ${
            darkMode ? 'border-white/10' : 'border-gray-200'
          }`}
        >
          <FaSearch className="text-[#A5A0FF] shrink-0 text-sm" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to a section or run an action..."
            className={`w-full bg-transparent text-sm outline-none ${
              darkMode ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'
            }`}
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className={`p-1.5 rounded-lg transition cursor-pointer ${
              darkMode
                ? 'text-gray-400 hover:text-white hover:bg-white/10'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <FaTimes size={13} />
          </button>
        </div>

        {/* Action List */}
        <div className="max-h-80 overflow-y-auto p-2.5 space-y-1">
          {filtered.length === 0 ? (
            <p
              className={`py-8 text-center text-sm ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}
            >
              No matching commands found.
            </p>
          ) : (
            filtered.map((cmd, index) => {
              const Icon = cmd.icon;
              const isSelected = index === safeActiveIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => runCommand(cmd)}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-sm transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? darkMode
                        ? 'bg-[#A5A0FF]/18 text-white border border-[#A5A0FF]/35'
                        : 'bg-indigo-50 text-indigo-900 border border-indigo-200'
                      : darkMode
                        ? 'text-gray-300 border border-transparent hover:bg-white/[0.06]'
                        : 'text-gray-700 border border-transparent hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex items-center justify-center w-8 h-8 rounded-xl shrink-0 ${
                        isSelected
                          ? 'bg-[#A5A0FF] text-[#101116]'
                          : darkMode
                            ? 'bg-white/[0.06] text-[#A5A0FF]'
                            : 'bg-gray-100 text-indigo-600'
                      }`}
                    >
                      <Icon size={13} />
                    </span>
                    <div className="text-left min-w-0">
                      <p className="font-medium truncate">{cmd.label}</p>
                      <p
                        className={`text-[11px] ${
                          darkMode ? 'text-gray-400' : 'text-gray-500'
                        }`}
                      >
                        {cmd.group}
                      </p>
                    </div>
                  </div>
                  {cmd.shortcut && (
                    <kbd
                      className={`text-[11px] font-mono px-2 py-0.5 rounded-md border shrink-0 ${
                        darkMode
                          ? 'bg-white/[0.06] border-white/15 text-gray-300'
                          : 'bg-white border-gray-200 text-gray-600'
                      }`}
                    >
                      {cmd.shortcut}
                    </kbd>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Footer hint */}
        <div
          className={`flex items-center justify-between px-5 py-2.5 border-t text-[11px] ${
            darkMode
              ? 'border-white/10 text-gray-400 bg-white/[0.02]'
              : 'border-gray-200 text-gray-500 bg-gray-50/80'
          }`}
        >
          <span>Use ↑ ↓ to navigate · Enter to run</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
