import { Link } from 'wouter';
import { Facebook, Instagram, Twitter, Youtube, Linkedin } from 'lucide-react';
import { t } from '../lib/i18n';

export function Footer() {
  const translations = t();

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-pink-400">FanPage</h3>
            <p className="text-gray-400">{translations.footer.tagline}</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 text-pink-400">{translations.footer.social}</h3>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 text-pink-400">{translations.footer.quickLinks}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#home" className="text-gray-400 hover:text-pink-400 transition-colors">
                  {translations.header.nav.home}
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-gray-400 hover:text-pink-400 transition-colors">
                  {translations.header.nav.about}
                </Link>
              </li>
              <li>
                <Link href="#gallery" className="text-gray-400 hover:text-pink-400 transition-colors">
                  {translations.header.nav.gallery}
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-gray-400 hover:text-pink-400 transition-colors">
                  {translations.header.nav.contact}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2024 FanPage. {translations.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
