import type { ReactNode } from 'react';

interface AppDockProps {
  children: ReactNode;
}

export default function AppDock({ children }: AppDockProps) {
  return (
    <nav className="app-dock" aria-label="Aplicação">
      {children}
    </nav>
  );
}
