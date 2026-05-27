import React from 'react';
import { ChefHat, BookOpen, Search, PlusCircle, User, Heart } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  favoritesCount: number;
}

export default function Navbar({ activeTab, setActiveTab, favoritesCount }: NavbarProps) {
  const navItems = [
    { id: 'recipes', label: 'Receitas', icon: ChefHat },
    { id: 'search', label: 'Busca Suprema', icon: Search },
    { id: 'blog', label: 'Blog & Dicas', icon: BookOpen },
    { id: 'share', label: 'Compartilhar', icon: PlusCircle },
    { id: 'profile', label: 'Meu Perfil', icon: User },
  ];

  return (
    <header id="main-navbar-container" className="sticky top-0 z-50 w-full bg-sleek-bg/90 backdrop-blur-md border-b border-sleek-border transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div 
            id="navbar-logo-section" 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setActiveTab('recipes')}
          >
            <div className="bg-sleek-orange p-2 rounded-xl text-white transition-transform group-hover:rotate-6 duration-300 shadow-md shadow-sleek-orange/15">
              <ChefHat className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="font-sans text-xl font-bold text-sleek-dark tracking-tight block leading-none">
                GUSTO<span className="text-sleek-orange">.</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-[#5A4E46] uppercase font-semibold">
                SABORES EXCLUSIVOS
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-[13px] font-semibold uppercase tracking-wider transition-all duration-300 relative ${
                    isActive
                      ? 'text-sleek-orange bg-sleek-orange/5 font-bold'
                      : 'text-sleek-dark-muted hover:text-sleek-dark hover:bg-sleek-dark/5'
                  }`}
                >
                  <Icon className="w-4 h-4 text-current" />
                  <span>{item.label}</span>
                  {item.id === 'profile' && favoritesCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-sleek-orange text-white font-mono text-[9px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse border border-white">
                      {favoritesCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Profile Trigger indicator */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setActiveTab('profile')}
              className={`p-2 rounded-full border border-sleek-border bg-white transition-all relative ${
                activeTab === 'profile' ? 'border-sleek-orange' : ''
              }`}
            >
              <User className="w-5 h-5 text-sleek-dark-muted" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-sleek-orange text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center border border-white font-mono">
                  {favoritesCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar (Very clean and app-like) */}
      <div id="mobile-bottom-nav" className="md:hidden fixed bottom-0 left-0 right-0 bg-sleek-bg border-t border-sleek-border py-2.5 px-4 z-50 shadow-2xl flex justify-around items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center space-y-0.5 px-3 py-1 rounded-xl transition-all ${
                isActive ? 'text-sleek-orange font-bold' : 'text-[#878175]'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {item.id === 'profile' && favoritesCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-sleek-orange text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-mono">
                    {favoritesCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] uppercase font-semibold tracking-wider">{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
