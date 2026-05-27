import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Heart, ChefHat, Sparkles, AlertCircle, Edit3, Save, Compass, CheckCircle2 } from 'lucide-react';
import { Recipe, UserPreferences } from '../types';
import RecipeCard from './RecipeCard';

interface UserProfileProps {
  user: UserPreferences;
  onUpdateUser: (updatedUser: UserPreferences) => void;
  recipes: Recipe[];
  favorites: string[];
  onToggleFavorite: (e: React.MouseEvent, id: string) => void;
  onSelectRecipe: (recipe: Recipe) => void;
  onNavigateToRecipes: () => void;
}

export default function UserProfile({
  user,
  onUpdateUser,
  recipes,
  favorites,
  onToggleFavorite,
  onSelectRecipe,
  onNavigateToRecipes
}: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio);
  const [experienceLevel, setExperienceLevel] = useState(user.experienceLevel);
  const [dietaryRestrictions, setDietaryRestrictions] = useState<string[]>(user.dietaryRestrictions);
  const [showSavedFeedback, setShowSavedFeedback] = useState(false);

  // Filter recipes the user has favorited
  const favoriteRecipes = recipes.filter((r) => favorites.includes(r.id));

  // Filter recipes the user has authored themselves
  const userAuthoredRecipes = recipes.filter((r) => r.isUserCreated === true);

  const handleToggleRestriction = (tag: string) => {
    if (dietaryRestrictions.includes(tag)) {
      setDietaryRestrictions(dietaryRestrictions.filter((t) => t !== tag));
    } else {
      setDietaryRestrictions([...dietaryRestrictions, tag]);
    }
  };

  const handleSaveChanges = () => {
    onUpdateUser({
      name,
      avatar: user.avatar,
      experienceLevel,
      dietaryRestrictions,
      bio
    });
    setIsEditing(false);
    setShowSavedFeedback(true);
    setTimeout(() => {
      setShowSavedFeedback(false);
    }, 3000);
  };

  return (
    <div id="user-profile-personalized-dashboard" className="max-w-6xl mx-auto pb-12 space-y-8">
      
      {/* Toast Save Successfully Feedback */}
      <AnimatePresence>
        {showSavedFeedback && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase font-mono shadow-xl flex items-center space-x-2 border border-emerald-500"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Perfil Atualizado com Sucesso!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Profile Showcase Card */}
      <div className="bg-white border border-sleek-border rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden">
        {/* Subtle decorative elements for gourmet editorial experience */}
        <div className="absolute right-0 top-0 w-32 h-32 bg-sleek-orange/5 rounded-bl-full pointer-events-none" />

        {/* Avatar */}
        <div className="mx-auto md:mx-0 flex-shrink-0 relative">
          <img
            src={user.avatar}
            alt={user.name}
            referrerPolicy="no-referrer"
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-white shadow-xl shadow-sleek-dark/10 object-cover"
          />
          <span className="absolute bottom-1 right-1 p-1 bg-sleek-orange rounded-full border-2 border-white text-white">
            <ChefHat className="w-4 h-4" />
          </span>
        </div>

        {/* Profile Details Content block */}
        <div className="flex-grow space-y-4 text-center md:text-left w-full">
          {!isEditing ? (
            <>
              {/* Not editing layout */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-sans text-2xl sm:text-3xl font-bold text-sleek-dark tracking-tight flex items-center justify-center md:justify-start gap-2">
                    <span>{user.name}</span>
                    <span className="text-xs font-semibold px-2 py-0.5 bg-sleek-orange/5 border border-sleek-orange/20 text-sleek-orange rounded-full font-mono">
                      {user.experienceLevel}
                    </span>
                  </h2>
                  <p className="text-xs text-[#878175] font-mono mt-1">Confeiteiro Gourmet desde Maio de 2026</p>
                </div>

                <button
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 self-center md:self-start bg-white border border-sleek-border hover:bg-sleek-bg-alt text-sleek-dark-muted text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Editar Perfil</span>
                </button>
              </div>

              <p className="text-sm text-sleek-dark-muted leading-relaxed max-w-2xl mx-auto md:mx-0 whitespace-pre-line bg-sleek-bg-alt p-4 rounded-2xl border border-sleek-border font-sans">
                {user.bio || 'Adicione uma breve bio profissional contando suas receitas favoritas no portal!'}
              </p>

              {/* Preferences and restrictions badges */}
              <div className="pt-2 text-left">
                <span className="text-[10px] font-bold font-mono uppercase text-[#a49e93] tracking-wider block mb-2">Preferências Dietéticas</span>
                <div className="flex flex-wrap gap-1.5">
                  {user.dietaryRestrictions.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-semibold font-mono rounded-lg bg-sleek-orange/5 border border-sleek-orange/10 text-sleek-orange"
                    >
                      {tag}
                    </span>
                  ))}
                  {user.dietaryRestrictions.length === 0 && (
                    <span className="text-xs italic text-[#878175]">Nenhuma restrição selecionada</span>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4 text-left">
              {/* Editing form fields layout */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#878175] uppercase tracking-wider font-mono mb-1.5">Seu Nome / Apelido</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-sm px-4 py-2 border border-sleek-border bg-white text-gray-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-sleek-orange"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#878175] uppercase tracking-wider font-mono mb-1.5">Seu Nível de Cozinha</label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value as any)}
                    className="w-full text-sm px-3 py-2 border border-sleek-border bg-white text-gray-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-sleek-orange"
                  >
                    <option value="Iniciante">Iniciante</option>
                    <option value="Intermediário">Intermediário</option>
                    <option value="Chef Profissional">Chef Profissional</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#878175] uppercase tracking-wider font-mono mb-1.5">Minha Biografia</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  className="w-full text-sm p-3 border border-sleek-border bg-white text-gray-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-sleek-orange"
                />
              </div>

              {/* Dietary Tags multi-selecting */}
              <div>
                <label className="block text-xs font-bold text-[#878175] uppercase tracking-wider font-mono mb-1.5">Suas Dietas (Marque p/ filtrar receitas automáticas)</label>
                <div className="flex flex-wrap gap-2">
                  {['Vegetariano', 'Vegano', 'Sem Glúten', 'Sem Lactose', 'Gourmet'].map((tag) => {
                    const isChecked = dietaryRestrictions.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleToggleRestriction(tag)}
                        className={`px-3 py-1 text-xs rounded-lg font-semibold font-mono border transition-all ${
                          isChecked
                            ? 'bg-sleek-orange border-sleek-orange text-white'
                            : 'bg-white border-sleek-border text-sleek-dark-muted hover:border-sleek-orange/20'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 border border-sleek-border bg-white text-xs font-bold text-sleek-dark-muted rounded-xl hover:bg-sleek-bg-alt uppercase tracking-wider"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleSaveChanges}
                  className="px-4 py-2 bg-sleek-orange text-white text-xs font-bold rounded-xl hover:bg-sleek-orange-hover flex items-center justify-center gap-1 uppercase tracking-wider"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Salvar Alterações</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Grid displays: Favorites vs Shared creations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Authored creations section */}
        <div className="lg:col-span-1 space-y-4">
          <div className="border-b border-sleek-border pb-3 flex items-center justify-between">
            <h3 className="font-sans text-lg font-bold text-sleek-dark flex items-center gap-2">
              <ChefHat className="w-4.5 h-4.5 text-sleek-orange" />
              <span>Minhas Receitas ({userAuthoredRecipes.length})</span>
            </h3>
          </div>

          <div className="space-y-3">
            {userAuthoredRecipes.map((r) => (
              <div
                key={r.id}
                onClick={() => onSelectRecipe(r)}
                className="p-3 bg-white border border-sleek-border hover:border-sleek-orange/30 rounded-2xl flex items-center gap-3 cursor-pointer hover:shadow-md transition-all group"
              >
                <img
                  src={r.image}
                  alt={r.title}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div className="flex-grow">
                  <h4 className="text-xs font-bold text-sleek-dark line-clamp-1 group-hover:text-sleek-orange">
                    {r.title}
                  </h4>
                  <span className="text-[10px] text-[#878175] font-mono leading-none block mt-0.5">
                    {r.category} • {r.prepTime + r.cookTime}min
                  </span>
                </div>
              </div>
            ))}
            {userAuthoredRecipes.length === 0 && (
              <div className="text-center py-10 bg-sleek-bg-alt border border-dashed border-sleek-border rounded-2xl">
                <AlertCircle className="w-5 h-5 text-[#878175]/60 mx-auto mb-2" />
                <p className="text-xs text-[#5d5952] italic font-sans">Ainda não compartilhou nenhuma receita.</p>
                <button
                  onClick={onNavigateToRecipes}
                  className="text-[10px] text-sleek-orange font-bold uppercase tracking-wider block mx-auto mt-2 hover:underline"
                >
                  Compartilhar agora+
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Favorites section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="border-b border-sleek-border pb-3 flex items-center justify-between">
            <h3 className="font-sans text-lg font-bold text-sleek-dark flex items-center gap-2">
              <Heart className="w-4.5 h-4.5 text-sleek-orange fill-sleek-orange" />
              <span>Minhas Favoritas Salvas ({favoriteRecipes.length})</span>
            </h3>
          </div>

          {favoriteRecipes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {favoriteRecipes.map((r) => (
                <RecipeCard
                  key={r.id}
                  recipe={r}
                  isFavorite={true}
                  onToggleFavorite={onToggleFavorite}
                  onSelectRecipe={onSelectRecipe}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-sleek-bg-alt border border-dashed border-sleek-border rounded-3xl">
              <Compass className="w-8 h-8 text-[#878175]/60 mx-auto mb-3" />
              <h4 className="font-sans text-sm font-bold text-sleek-dark">Estação de Favoritos Vazia</h4>
              <p className="text-xs text-[#878175] mt-1.5 leading-relaxed max-w-sm mx-auto font-sans">
                Explore a ampla sessão de Doces & Pratos Gourmet e adicione os que mais gosta clicando nos coraçõezinhos!
              </p>
              <button
                onClick={onNavigateToRecipes}
                className="mt-4 px-4 py-2 bg-sleek-orange text-white text-[11px] font-bold rounded-xl uppercase tracking-wider hover:bg-sleek-orange-hover"
              >
                Voltar p/ Receitas
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
