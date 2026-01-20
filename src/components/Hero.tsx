import { t } from '../lib/i18n';
import heroImage from '../../394.jpg';

export function Hero() {
  const translations = t();

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-black/30 z-10" />
      <div className="container mx-auto px-4 relative z-20 text-center">
        <div className="animate-fade-in-up mb-8">
          <div className="mb-8">
            <img
              src={heroImage}
              alt="Hero"
              className="w-full max-w-2xl mx-auto rounded-2xl shadow-2xl border-4 border-white"
            />
          </div>
          <div className="text-white animate-fade-in-up-delay">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
              {translations.hero.title}
            </h2>
            <p className="text-xl md:text-2xl drop-shadow-md">
              {translations.hero.subtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
