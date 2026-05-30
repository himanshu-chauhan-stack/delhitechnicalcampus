import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu } from 'lucide-react';
import { NAV_ITEMS } from '@/lib/data';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  return (
    <nav
      className={`bg-dtc-navy text-white transition-all duration-300 ${
        scrolled ? 'sticky top-0 z-50 shadow-xs' : 'relative z-40'
      }`}
    >
      <div className="section-container">
        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center justify-center h-14">
          <div className="flex items-center justify-center gap-1">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.href.startsWith('http') ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 px-3 py-2 text-[13px] font-medium uppercase tracking-wide hover:text-dtc-orange transition-colors"
                  >
                    {item.label}
                    {item.children && <ChevronDown className="w-3.5 h-3.5" />}
                  </a>
                ) : (
                  <Link
                    to={item.href}
                    className="flex items-center gap-1 px-3 py-2 text-[13px] font-medium uppercase tracking-wide hover:text-dtc-orange transition-colors"
                  >
                    {item.label}
                    {item.children && <ChevronDown className="w-3.5 h-3.5" />}
                  </Link>
                )}

                {/* Mega Dropdown */}
                {item.children && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 bg-white text-dtc-text shadow-xl rounded-b-lg py-3 min-w-[260px] border-t-2 border-dtc-orange">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.href}
                        className="block px-5 py-2 text-sm hover:bg-dtc-gray hover:text-dtc-orange transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="lg:hidden flex items-center justify-between h-12">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button className="p-2 hover:text-dtc-orange transition-colors">
                <Menu className="w-5 h-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] bg-dtc-navy text-white border-none overflow-y-auto">
              <div className="flex flex-col gap-1 mt-6">
                {NAV_ITEMS.map((item) => (
                  <div key={item.label}>
                    {item.children ? (
                      <div>
                        <button
                          onClick={() =>
                            setActiveDropdown(activeDropdown === item.label ? null : item.label)
                          }
                          className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium hover:text-dtc-orange transition-colors border-b border-white/10"
                        >
                          {item.label}
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              activeDropdown === item.label ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {activeDropdown === item.label && (
                          <div className="bg-dtc-navy-light">
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                to={child.href}
                                className="block px-8 py-2.5 text-sm hover:text-dtc-orange transition-colors"
                                onClick={() => setMobileOpen(false)}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : item.href.startsWith('http') ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-4 py-3 text-sm font-medium hover:text-dtc-orange transition-colors border-b border-white/10"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        to={item.href}
                        className="block px-4 py-3 text-sm font-medium hover:text-dtc-orange transition-colors border-b border-white/10"
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </SheetContent>
          </Sheet>

          <span className="text-sm font-medium">MENU</span>
          <div className="w-10" />
        </div>
      </div>
    </nav>
  );
}
