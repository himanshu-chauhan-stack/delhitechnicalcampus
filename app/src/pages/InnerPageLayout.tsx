import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface InnerPageLayoutProps {
  title: string;
  breadcrumb: string;
  children: React.ReactNode;
}

export default function InnerPageLayout({ title, breadcrumb, children }: InnerPageLayoutProps) {
  return (
    <main>
      {/* Page Banner */}
      <section className="bg-dtc-navy grain-overlay py-16 md:py-20 relative">
        <div className="section-container relative z-10 text-center">
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white mb-4">{title}</h1>
          <nav className="flex items-center justify-center gap-2 text-sm text-white/70">
            <Link to="/" className="flex items-center gap-1 hover:text-dtc-orange transition-colors">
              <Home className="w-3.5 h-3.5" />
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-dtc-orange">{breadcrumb}</span>
          </nav>
        </div>
      </section>

      {/* Page Content */}
      <section className="py-12 md:py-16 bg-white">
        <div className="section-container">
          {children}
        </div>
      </section>
    </main>
  );
}
