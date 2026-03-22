import type { ReactNode } from "react";
import { Navbar } from "@/design-system/organisms/Navbar";

interface PageLayoutProps {
  children: ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[rgb(var(--color-bg))]">
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <footer className="border-t border-[rgb(var(--color-border))] py-6 text-center">
        <p className="text-xs text-[rgb(var(--color-text-muted))] font-mono">
          Built with ♥ using{" "}
          <a
            href="https://rickandmortyapi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-portal-400 hover:text-portal-300 underline underline-offset-2"
          >
            rickandmortyapi.com
          </a>
        </p>
      </footer>
    </div>
  );
}
