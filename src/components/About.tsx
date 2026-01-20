import { t } from '../lib/i18n';
import aboutImage from '../../394.jpg';

export function About() {
  const translations = t();

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          {translations.about.title}
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-pink-600 mx-auto mt-4 rounded" />
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <img
              src={aboutImage}
              alt="About"
              className="w-full rounded-xl shadow-2xl"
            />
          </div>
          <div className="animate-fade-in-delay">
            <h3 className="text-3xl font-bold mb-6 text-indigo-600 dark:text-indigo-400">
              {translations.about.heading}
            </h3>
            {translations.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-lg text-gray-700 dark:text-gray-300 mb-4 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
