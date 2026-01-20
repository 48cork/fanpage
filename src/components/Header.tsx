import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Menu, X, Globe } from 'lucide-react';
import { t, setLanguage, getLanguage, type Language } from '../lib/i18n';
import { cn } from '../lib/utils';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState<Language>(getLanguage());
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    setCurrentLang(getLanguage());
  }, [refreshKey]);

  const toggleLanguage = () => {
    const newLang = currentLang === 'pt' ? 'en' : 'pt';
    setLanguage(newLang);
    setCurrentLang(newLang);
    setRefreshKey(prev => prev + 1);
    // Small delay to ensure state updates before reload
    setTimeout(() => {
      window.location.reload();
    }, 50);
  };

  const translations = t();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⭐</span>
            <Link href="/" className="text-xl font-bold">
              {translations.header.logo}
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="#home" className="hover:text-pink-400 transition-colors">
              {translations.header.nav.home}
            </Link>
            <Link href="#about" className="hover:text-pink-400 transition-colors">
              {translations.header.nav.about}
            </Link>
            <Link href="#gallery" className="hover:text-pink-400 transition-colors">
              {translations.header.nav.gallery}
            </Link>
            <Link href="#contact" className="hover:text-pink-400 transition-colors">
              {translations.header.nav.contact}
            </Link>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-1 rounded-md hover:bg-white/20 transition-colors"
              aria-label="Toggle language"
            >
              <Globe className="w-4 h-4" />
              <span className="uppercase">{currentLang}</span>
            </button>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <nav
          className={cn(
            'md:hidden overflow-hidden transition-all duration-300',
            isMenuOpen ? 'max-h-64 pb-4' : 'max-h-0'
          )}
        >
          <div className="flex flex-col gap-4 pt-4">
            <Link
              href="#home"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-pink-400 transition-colors"
            >
              {translations.header.nav.home}
            </Link>
            <Link
              href="#about"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-pink-400 transition-colors"
            >
              {translations.header.nav.about}
            </Link>
            <Link
              href="#gallery"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-pink-400 transition-colors"
            >
              {translations.header.nav.gallery}
            </Link>
            <Link
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-pink-400 transition-colors"
            >
              {translations.header.nav.contact}
            </Link>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-1 rounded-md hover:bg-white/20 transition-colors w-fit"
            >
              <Globe className="w-4 h-4" />
              <span className="uppercase">{currentLang}</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
