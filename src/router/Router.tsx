import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode, MouseEvent } from 'react';

interface RouterContextValue {
  path: string;
  segments: string[];
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function readPath(): string {
  const hash = window.location.hash.replace(/^#/, '');
  return hash.startsWith('/') ? hash : '/';
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(readPath());

  useEffect(() => {
    const onHashChange = () => setPath(readPath());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (to: string) => {
    if (readPath() === to) {
      // Force a refresh of the route even if the hash is unchanged
      setPath(to);
      return;
    }
    window.location.hash = to;
  };

  const segments = path.split('/').filter(Boolean);

  return (
    <RouterContext.Provider value={{ path, segments, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used within a RouterProvider');
  return ctx;
}

interface LinkProps {
  to: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Link({ to, children, className, onClick }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(to);
    onClick?.();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <a href={`#${to}`} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}
