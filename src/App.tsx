import React, { useState } from 'react';
import { Heart, Star, Sparkles, Users, Camera } from 'lucide-react';

const characters = [
  {
    name: 'Elouise',
    color: 'from-purple-500 to-purple-700',
    bgColor: 'bg-purple-100 dark:bg-purple-900/20',
    textColor: 'text-purple-600 dark:text-purple-400',
    personality: 'Misteriosa e poderosa',
    traits: ['Líder natural', 'Cabelo roxo icônico', 'Estilo único'],
    quote: 'O poder está em ser você mesmo',
  },
  {
    name: 'Keith',
    color: 'from-amber-400 to-amber-600',
    bgColor: 'bg-amber-100 dark:bg-amber-900/20',
    textColor: 'text-amber-600 dark:text-amber-400',
    personality: 'Enérgico e corajoso',
    traits: ['Cabelo loiro selvagem', 'Sempre animado', 'Protetor do grupo'],
    quote: 'Nunca desista dos seus amigos!',
  },
  {
    name: 'June',
    color: 'from-yellow-400 to-orange-500',
    bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
    textColor: 'text-yellow-600 dark:text-yellow-500',
    personality: 'Doce e otimista',
    traits: ['Sorriso contagiante', 'Coração de ouro', 'Sempre positiva'],
    quote: 'A felicidade está nas pequenas coisas',
  },
  {
    name: 'Pleen',
    color: 'from-pink-400 to-pink-600',
    bgColor: 'bg-pink-100 dark:bg-pink-900/20',
    textColor: 'text-pink-600 dark:text-pink-400',
    personality: 'Fashionista e confiante',
    traits: ['Estilo impecável', 'Determinada', 'Adora música'],
    quote: 'Seja ousado, seja você!',
  },
  {
    name: 'Binky',
    color: 'from-green-400 to-emerald-600',
    bgColor: 'bg-green-100 dark:bg-green-900/20',
    textColor: 'text-green-600 dark:text-green-400',
    personality: 'Divertida e autêntica',
    traits: ['Energia contagiante', 'Cabelo verde único', 'Espírito livre'],
    quote: 'Seja diferente, seja incrível!',
  },
];

const fanArt = [
  { id: 1, artist: 'ArtLover99', likes: 234, character: 'Elouise' },
  { id: 2, artist: 'DrawMaster', likes: 189, character: 'Keith' },
  { id: 3, artist: 'ColorfulDreams', likes: 312, character: 'Todos' },
  { id: 4, artist: 'PixelPro', likes: 156, character: 'June & Binky' },
  { id: 5, artist: 'SketchQueen', likes: 278, character: 'Pleen' },
  { id: 6, artist: 'FanArtKing', likes: 201, character: 'Grupo Completo' },
];

function App() {
  const [activeTab, setActiveTab] = useState<'characters' | 'gallery' | 'about'>('characters');
  const [likedArt, setLikedArt] = useState<Set<number>>(new Set());

  const toggleLike = (id: number) => {
    const newLiked = new Set(likedArt);
    if (newLiked.has(id)) {
      newLiked.delete(id);
    } else {
      newLiked.add(id);
    }
    setLikedArt(newLiked);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                  The Powerpuff Gang
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Fan Page Oficial</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Users className="w-4 h-4" />
              <span>15.2k Fãs</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-2 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-full p-2 shadow-lg">
          <button
            onClick={() => setActiveTab('characters')}
            className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
              activeTab === 'characters'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-700/50'
            }`}
          >
            <Users className="w-4 h-4 inline mr-2" />
            Personagens
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
              activeTab === 'gallery'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-700/50'
            }`}
          >
            <Camera className="w-4 h-4 inline mr-2" />
            Galeria de Fãs
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
              activeTab === 'about'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-700/50'
            }`}
          >
            <Star className="w-4 h-4 inline mr-2" />
            Sobre
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 pb-12">
        {activeTab === 'characters' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {characters.map((char, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300"
              >
                <div className={`h-32 bg-gradient-to-r ${char.color} relative`}>
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
                    <div
                      className={`w-24 h-24 ${char.bgColor} rounded-full border-4 border-white dark:border-gray-800 flex items-center justify-center text-4xl font-bold ${char.textColor}`}
                    >
                      {char.name[0]}
                    </div>
                  </div>
                </div>
                <div className="pt-16 px-6 pb-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                    {char.name}
                  </h3>
                  <p className={`text-sm font-semibold ${char.textColor} mb-4`}>
                    {char.personality}
                  </p>
                  <div className="space-y-2 mb-4">
                    {char.traits.map((trait, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400"
                      >
                        <Star className="w-3 h-3 fill-current text-yellow-500" />
                        <span>{trait}</span>
                      </div>
                    ))}
                  </div>
                  <div className={`${char.bgColor} rounded-lg p-3 italic text-sm ${char.textColor}`}>
                    &quot;{char.quote}&quot;
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'gallery' && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                Galeria de Arte dos Fãs
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Artes incríveis criadas pela nossa comunidade!
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {fanArt.map((art) => (
                <div
                  key={art.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all"
                >
                  <div className="aspect-square bg-gradient-to-br from-purple-200 via-pink-200 to-blue-200 dark:from-purple-800 dark:via-pink-800 dark:to-blue-800 flex items-center justify-center">
                    <Camera className="w-24 h-24 text-white/50" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Por: {art.artist}
                      </span>
                      <button
                        onClick={() => toggleLike(art.id)}
                        className="flex items-center gap-1 text-sm"
                      >
                        <Heart
                          className={`w-5 h-5 ${
                            likedArt.has(art.id)
                              ? 'fill-red-500 text-red-500'
                              : 'text-gray-400'
                          } transition-colors`}
                        />
                        <span className="text-gray-600 dark:text-gray-400">
                          {art.likes + (likedArt.has(art.id) ? 1 : 0)}
                        </span>
                      </button>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-500">
                      Personagem: {art.character}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 text-center">
                Sobre The Powerpuff Gang
              </h2>

              <div className="space-y-6 text-gray-600 dark:text-gray-300">
                <p className="text-lg leading-relaxed">
                  Bem-vindo à fan page oficial de{' '}
                  <span className="font-bold text-purple-600 dark:text-purple-400">
                    The Powerpuff Gang
                  </span>
                  ! Esta é uma comunidade dedicada a celebrar Elouise, Keith, June, Pleen e Binky - cinco
                  personagens únicos que conquistaram corações ao redor do mundo.
                </p>

                <div className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                    ✨ Por que amamos o Gang?
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <Star className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
                      <span>
                        <strong>Diversidade:</strong> Cada personagem tem sua própria personalidade única
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Star className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
                      <span>
                        <strong>Amizade:</strong> Eles mostram o verdadeiro significado de trabalho em equipe
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Star className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
                      <span>
                        <strong>Autenticidade:</strong> Cada um permanece fiel a si mesmo
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
                    💜 Junte-se à Comunidade!
                  </h3>
                  <p>
                    Compartilhe suas fan arts, teorias, e mostre seu amor por The Powerpuff Gang! Somos uma
                    comunidade de 15.2k fãs e crescendo a cada dia.
                  </p>
                </div>

                <div className="text-center pt-4">
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    Fan Page criada com ❤️ pela comunidade
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center gap-2 mb-4">
            {characters.map((char, idx) => (
              <div
                key={idx}
                className={`w-10 h-10 rounded-full bg-gradient-to-br ${char.color} flex items-center justify-center text-white font-bold text-sm`}
              >
                {char.name[0]}
              </div>
            ))}
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            © 2026 The Powerpuff Gang Fan Page. Feito com 💜 por fãs, para fãs.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
