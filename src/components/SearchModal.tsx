import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import {
  AGENT_MODULES,
  CLI_RUST_MODULES,
  DOCKER_MODULES,
  DOTFILES_MODULES,
  GIT_MODULES,
  MCP_MODULES,
  MISE_MODULES,
  STARSHIP_MODULES,
  TERMUX_MODULES,
  ZSH_MODULES,
} from '@/lib/constants';

interface SearchResultItem {
  url: string;
  title: string;
  course: string;
  excerpt: string;
  icon?: string;
}

interface PagefindRawData {
  url: string;
  meta?: { title?: string; course?: string };
  excerpt?: string;
}

interface PagefindResult {
  data: () => Promise<PagefindRawData>;
}

// All indexed modules across courses for client fallback and dev mode
const ALL_MODULES: SearchResultItem[] = [
  ...MISE_MODULES.map((m) => ({
    url: `/guias/mise/${m.slug}`,
    title: m.title,
    course: 'Mise',
    excerpt: m.description,
  })),
  ...ZSH_MODULES.map((m) => ({
    url: `/guias/zsh-ohmyzsh/${m.slug}`,
    title: m.title,
    course: 'Zsh + Oh My Zsh',
    excerpt: m.description,
  })),
  ...STARSHIP_MODULES.map((m) => ({
    url: `/guias/starship-nerdfonts/${m.slug}`,
    title: m.title,
    course: 'Starship',
    excerpt: m.description,
  })),
  ...DOTFILES_MODULES.map((m) => ({
    url: `/guias/dotfiles-nvim/${m.slug}`,
    title: m.title,
    course: 'Dotfiles + Neovim',
    excerpt: m.description,
  })),
  ...DOCKER_MODULES.map((m) => ({
    url: `/guias/docker-dev/${m.slug}`,
    title: m.title,
    course: 'Docker Dev',
    excerpt: m.description,
  })),
  ...MCP_MODULES.map((m) => ({
    url: `/guias/mcp-skills/${m.slug}`,
    title: m.title,
    course: 'MCP & Skills',
    excerpt: m.description,
  })),
  ...GIT_MODULES.map((m) => ({
    url: `/guias/git-lazygit/${m.slug}`,
    title: m.title,
    course: 'Git Pro + Lazygit',
    excerpt: m.description,
  })),
  ...CLI_RUST_MODULES.map((m) => ({
    url: `/guias/cli-rust/${m.slug}`,
    title: m.title,
    course: 'CLI Moderna Rust',
    excerpt: m.description,
  })),
  ...AGENT_MODULES.map((m) => ({
    url: `/guias/agentes-terminal/${m.slug}`,
    title: m.title,
    course: 'Agentes IA en Terminal',
    excerpt: m.description,
  })),
  ...TERMUX_MODULES.map((m) => ({
    url: `/guias/termux/${m.slug}`,
    title: m.title,
    course: 'Termux Móvil',
    excerpt: m.description,
  })),
];

export const SearchModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isMac, setIsMac] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setIsMac(/(Mac|iPhone|iPod|iPad)/i.test(navigator.userAgent));

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
      setResults([]);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Search logic: Try Pagefind if available, fallback to in-memory module list
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setSelectedIndex(0);
      return;
    }

    let isMounted = true;
    const cleanQuery = query.toLowerCase().trim();

    async function performSearch() {
      try {
        // @ts-expect-error
        if (typeof window !== 'undefined' && window.pagefind) {
          // @ts-expect-error
          const search = await window.pagefind.search(query);
          const rawResults = await Promise.all(
            search.results.slice(0, 8).map((r: PagefindResult) => r.data()),
          );
          if (isMounted && rawResults.length > 0) {
            setResults(
              rawResults.map((r: PagefindRawData) => ({
                url: r.url,
                title: r.meta?.title || r.url,
                course: r.meta?.course || 'Guía',
                excerpt: r.excerpt?.replace(/<[^>]+>/g, '') || '',
              })),
            );
            return;
          }
        }
      } catch {
        // Fallback to in-memory search
      }

      // In-memory instant search
      const filtered = ALL_MODULES.filter(
        (m) =>
          m.title.toLowerCase().includes(cleanQuery) ||
          m.excerpt.toLowerCase().includes(cleanQuery) ||
          m.course.toLowerCase().includes(cleanQuery),
      ).slice(0, 8);

      if (isMounted) {
        setResults(filtered);
        setSelectedIndex(0);
      }
    }

    const timer = setTimeout(performSearch, 50);
    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [query]);

  const handleSelect = (url: string) => {
    setIsOpen(false);
    window.location.href = url;
  };

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (results.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + (results.length || 1)) % (results.length || 1),
      );
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      handleSelect(results[selectedIndex].url);
    }
  };

  return (
    <>
      {/* Search Trigger Button in Header */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-3 rounded-lg border border-[#232326] bg-[#15151A] px-3 py-1.5 text-xs font-mono text-[#9CA3AF] transition-all hover:border-[#22D3EE]/40 hover:text-white cursor-pointer"
        aria-label="Buscar en las guías"
      >
        <svg
          aria-hidden="true"
          className="h-3.5 w-3.5 text-[#22D3EE]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <span className="hidden sm:inline">Buscar guías...</span>
        <span className="sm:hidden">Buscar</span>
        <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded bg-[#0A0A0B] px-1.5 py-0.5 text-[10px] font-mono text-[#22D3EE] border border-[#232326]">
          {isMac ? '⌘K' : 'Ctrl+K'}
        </kbd>
      </button>

      {/* Modal Dialog Backdrop */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Buscador de guías"
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24"
        >
          {/* Clickable Backdrop Overlay */}
          <button
            type="button"
            className="fixed inset-0 bg-black/80 backdrop-blur-sm cursor-default w-full h-full border-0 outline-none"
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar modal de búsqueda"
          />

          {/* Modal Card */}
          <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-xl border border-[#232326] bg-[#0A0A0B] shadow-2xl transition-all">
            {/* Input Bar */}
            <div className="flex items-center border-b border-[#232326] px-4 py-3 bg-[#15151A]">
              <svg
                aria-hidden="true"
                className="mr-3 h-5 w-5 text-[#22D3EE]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Buscar por comando, herramienta o concepto (ej: task, env, rebase, compose)..."
                className="w-full bg-transparent text-sm font-mono text-white placeholder-zinc-500 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs text-zinc-500 hover:text-zinc-300 font-mono px-2 cursor-pointer"
                >
                  Limpiar
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="ml-2 rounded border border-[#232326] bg-[#0A0A0B] px-1.5 py-0.5 text-[10px] font-mono text-zinc-400 hover:text-white cursor-pointer"
              >
                ESC
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-96 overflow-y-auto p-2">
              {results.length > 0 ? (
                <ul className="space-y-1">
                  {results.map((item, index) => {
                    const isSelected = index === selectedIndex;
                    return (
                      <li key={item.url}>
                        <a
                          href={item.url}
                          onClick={(e) => {
                            e.preventDefault();
                            handleSelect(item.url);
                          }}
                          className={`flex flex-col rounded-lg p-3 transition-colors ${
                            isSelected
                              ? 'bg-[#15151A] border border-[#22D3EE]/40 text-white'
                              : 'text-zinc-300 hover:bg-[#121216]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-sm font-mono font-bold text-white flex items-center gap-2">
                              {isSelected && (
                                <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
                              )}
                              {item.title}
                            </span>
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#22D3EE] bg-[#22D3EE]/10 px-2 py-0.5 rounded border border-[#22D3EE]/20">
                              {item.course}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-400 line-clamp-1 font-mono">
                            {item.excerpt}
                          </p>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : query.trim() ? (
                <div className="py-12 text-center text-sm font-mono text-zinc-500">
                  No encontramos resultados para &quot;{query}&quot; 😢
                </div>
              ) : (
                <div className="py-8 text-center text-xs font-mono text-zinc-500">
                  Escribe para buscar entre los {ALL_MODULES.length} módulos de
                  todas las guías disponibles.
                </div>
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-[#232326] bg-[#121216] px-4 py-2 text-[10px] font-mono text-zinc-500">
              <div className="flex items-center gap-3">
                <span>
                  <kbd className="rounded bg-[#0A0A0B] px-1 py-0.5 border border-[#232326]">
                    ↑
                  </kbd>{' '}
                  <kbd className="rounded bg-[#0A0A0B] px-1 py-0.5 border border-[#232326]">
                    ↓
                  </kbd>{' '}
                  Navegar
                </span>
                <span>
                  <kbd className="rounded bg-[#0A0A0B] px-1 py-0.5 border border-[#232326]">
                    ↵
                  </kbd>{' '}
                  Abrir
                </span>
              </div>
              <span className="text-[#A3E635]">
                {ALL_MODULES.length} Módulos Indexados
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
