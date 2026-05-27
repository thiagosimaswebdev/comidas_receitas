import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChefHat, Search, BookOpen, Star, Clock, Filter, Heart, ArrowRight, Compass, UtensilsCrossed, Calendar } from 'lucide-react';
import { Recipe, BlogPost, UserPreferences, Review } from './types';
import { INITIAL_RECIPES, INITIAL_BLOG, INITIAL_USER } from './data/initialData';
import Navbar from './components/Navbar';
import RecipeCard from './components/RecipeCard';
import RecipeDetail from './components/RecipeDetail';
import BlogCard from './components/BlogCard';
import IngredientSearch from './components/IngredientSearch';
import ShareRecipeForm from './components/ShareRecipeForm';
import UserProfile from './components/UserProfile';

export default function App() {
  // Navigation active tab
  const [activeTab, setActiveTab] = useState<string>('recipes');

  // Persistence triggers
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const saved = localStorage.getItem('aromassabores_recipes');
    return saved ? JSON.parse(saved) : INITIAL_RECIPES;
  });

  const [blog, setBlog] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('aromassabores_blog');
    return saved ? JSON.parse(saved) : INITIAL_BLOG;
  });

  const [currentUser, setCurrentUser] = useState<UserPreferences>(() => {
    const saved = localStorage.getItem('aromassabores_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('aromassabores_favorites');
    return saved ? JSON.parse(saved) : ['1', '4']; // Pre-populate some favorites
  });

  // Active Detail viewing recipe modal state
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  // Home Screen Filter categories state
  const [homeCategory, setHomeCategory] = useState<string>('Tudo');
  const [homeSearchQuery, setHomeSearchQuery] = useState<string>('');

  // Persist State to localStorage on variations
  useEffect(() => {
    localStorage.setItem('aromassabores_recipes', JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem('aromassabores_blog', JSON.stringify(blog));
  }, [blog]);

  useEffect(() => {
    localStorage.setItem('aromassabores_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('aromassabores_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Handle upvoting blog posts
  const handleLikeBlogPost = (postId: string) => {
    setBlog((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return { ...post, likes: post.likes + 1 };
        }
        return post;
      })
    );
  };

  // Dynamic review addition update inside custom recipes list
  const handleAddReview = (recipeId: string, newReview: Omit<Review, 'id' | 'date' | 'avatar'>) => {
    const completedReview: Review = {
      ...newReview,
      id: `rev-${Date.now()}`,
      avatar: currentUser.avatar,
      date: new Date().toISOString().split('T')[0],
    };

    setRecipes((prev) =>
      prev.map((r) => {
        if (r.id === recipeId) {
          const updatedReviews = [completedReview, ...r.reviews];
          // Update selected recipe detail in-place if open
          if (selectedRecipe && selectedRecipe.id === recipeId) {
            setSelectedRecipe({
              ...selectedRecipe,
              reviews: updatedReviews,
            });
          }
          return {
            ...r,
            reviews: updatedReviews,
          };
        }
        return r;
      })
    );
  };

  // Add a newly created user recipe online
  const handleAddRecipe = (newRecipe: Recipe) => {
    setRecipes((prev) => [newRecipe, ...prev]);
  };

  // Toggle favorite trigger
  const handleToggleFavorite = (recipeId: string) => {
    setFavorites((prev) => {
      if (prev.includes(recipeId)) {
        return prev.filter((id) => id !== recipeId);
      } else {
        return [...prev, recipeId];
      }
    });
  };

  const handleToggleFavoriteWithEvent = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    handleToggleFavorite(id);
  };

  // Extract filtered list for recipes tab of Home screen
  const filteredHomeRecipes = useMemo(() => {
    return recipes.filter((r) => {
      const matchesCategory =
        homeCategory === 'Tudo' || r.category === homeCategory;
      const matchesQuery =
        r.title.toLowerCase().includes(homeSearchQuery.toLowerCase()) ||
        r.description.toLowerCase().includes(homeSearchQuery.toLowerCase()) ||
        r.tags.some((t) => t.toLowerCase().includes(homeSearchQuery.toLowerCase()));
      return matchesCategory && matchesQuery;
    });
  }, [recipes, homeCategory, homeSearchQuery]);

  return (
    <div id="full-gourmet-application-root" className="min-h-screen bg-[#fcfbf7] text-[#1c1b19] font-sans flex flex-col selection:bg-[#df5138]/20 selection:text-[#df5138] pb-16 md:pb-0">
      
      {/* Navigation Layer */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        favoritesCount={favorites.length}
      />

      {/* Main Container body spacer */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: Recipes general catalog list view */}
          {activeTab === 'recipes' && (
            <motion.div
              key="recipes-catalog"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              {/* Home hero visual banner card */}
              <div className="relative rounded-3xl overflow-hidden bg-[#1c1b19] text-white p-8 sm:p-12 md:p-16 flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl shadow-[#1c1b19]/10">
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-none" />
                
                <div className="space-y-4 max-w-xl text-center md:text-left z-10">
                  <span className="px-3 py-1 bg-[#df5138] text-white text-[10px] font-bold uppercase tracking-widest rounded-full font-mono">
                    Gastronomia Exclusiva
                  </span>
                  <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                    Desperte o Chef Profissional que há em Você!
                  </h1>
                  <p className="text-[#a49e93] text-sm leading-relaxed">
                    Sua jornada de sabores irresistíveis e doces refinados começa aqui. Explore criações autorais da comunidade e compartilhe suas próprias receitas.
                  </p>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => setActiveTab('search')}
                      className="px-5 py-3 bg-[#df5138] hover:bg-[#c94129] active:scale-95 text-white text-xs font-bold tracking-wider uppercase rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-md shadow-[#df5138]/20"
                    >
                      <Search className="w-4 h-4" />
                      <span>Despensa Inteligente</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('share')}
                      className="px-5 py-3 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-white/40 active:scale-95 text-white text-xs font-bold tracking-wider uppercase rounded-xl transition-all flex items-center justify-center space-x-1.5"
                    >
                      <span>Publicar receita</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="relative w-full max-w-sm aspect-video sm:aspect-square md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex-shrink-0 z-10">
                  <img
                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"
                    alt="Prato do dia"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4">
                    <span className="text-[9px] font-bold font-mono text-[#f59e0b] uppercase tracking-wider">Receita Destaque</span>
                    <h3 className="font-serif text-sm font-bold text-white mt-0.5">Fettuccine com Salmão & Alecrim</h3>
                    <div className="flex gap-2 items-center text-white/80 text-[10px] font-mono mt-1">
                      <span>• 35 min</span>
                      <span>• Fácil</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Home Filter options */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#e9e5d9]">
                <div className="flex flex-wrap gap-1.5">
                  {['Tudo', 'Sobremesa', 'Prato Principal', 'Massas'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setHomeCategory(cat)}
                      className={`px-4 py-1.5 rounded-xl text-xs font-semibold tracking-wide border transition-all duration-300 ${
                        homeCategory === cat
                          ? 'bg-[#1c1b19] border-[#1c1b19] text-white font-bold'
                          : 'bg-[#faf8f4] border-[#e9e5d9] text-[#5d5952] hover:border-[#df5138]/20 hover:text-black'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-[#878175]" />
                  <input
                    id="home-recipe-text-search"
                    type="text"
                    placeholder="Filtrar receitas autorais..."
                    value={homeSearchQuery}
                    onChange={(e) => setHomeSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-[#e9e5d9] bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#df5138]"
                  />
                </div>
              </div>

              {/* Dynamic Grids display */}
              {filteredHomeRecipes.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                  {filteredHomeRecipes.map((recipe) => (
                    <RecipeCard
                      key={recipe.id}
                      recipe={recipe}
                      isFavorite={favorites.includes(recipe.id)}
                      onToggleFavorite={handleToggleFavoriteWithEvent}
                      onSelectRecipe={setSelectedRecipe}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-[#faf8f4] border border-dashed border-[#e9e5d9] rounded-3xl">
                  <Compass className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                  <h3 className="font-serif text-lg font-bold">Nenhuma receita localizada</h3>
                  <p className="text-xs text-[#878175] mt-1 max-w-sm mx-auto">
                    Não encontramos correspondência para "{homeSearchQuery}" com a categoria selecionada. Reduza o filtro de pesquisa!
                  </p>
                  <button
                    onClick={() => {
                      setHomeCategory('Tudo');
                      setHomeSearchQuery('');
                    }}
                    className="mt-4 px-4 py-2 bg-[#df5138] text-white text-xs font-bold rounded-xl tracking-wider uppercase hover:bg-red-500"
                  >
                    Mostrar Tudo
                  </button>
                </div>
              )}

            </motion.div>
          )}

          {/* TAB 2: Advanced ingredient search despensa */}
          {activeTab === 'search' && (
            <motion.div
              key="recipes-ingredient-search"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <IngredientSearch
                recipes={recipes}
                favorites={favorites}
                onToggleFavorite={handleToggleFavoriteWithEvent}
                onSelectRecipe={setSelectedRecipe}
              />
            </motion.div>
          )}

          {/* TAB 3: Cooking blog suggestions articles */}
          {activeTab === 'blog' && (
            <motion.div
              key="cooking-blog"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="px-3 py-1 bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-widest rounded-full font-mono">
                  Dicas e Ciência Gastronômica
                </span>
                <h2 className="font-serif text-3xl font-bold text-[#1c1b19] tracking-tight">O Almanaque do Cozinheiro Gourmet</h2>
                <p className="text-sm text-[#5d5952] leading-relaxed">
                  Confira segredos técnicos de grandes confeiteiros e chefs internacionais, truques práticos para panelas, emulsões e reações de química culinárias explicadas de forma simples!
                </p>
              </div>

              <div className="space-y-6 pt-4">
                {blog.map((post) => (
                  <BlogCard
                    key={post.id}
                    post={post}
                    onLike={handleLikeBlogPost}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 4: Creative user recipe sharing builder */}
          {activeTab === 'share' && (
            <motion.div
              key="share-creation-recipe"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <ShareRecipeForm
                onAddRecipe={handleAddRecipe}
                currentUser={currentUser}
                onSuccessRedirect={() => {
                  // Redirect to profile where their freshly shared item shows!
                  setActiveTab('profile');
                }}
              />
            </motion.div>
          )}

          {/* TAB 5: Profile dashboard user preferences panel */}
          {activeTab === 'profile' && (
            <motion.div
              key="user-favorites-profile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <UserProfile
                user={currentUser}
                onUpdateUser={setCurrentUser}
                recipes={recipes}
                favorites={favorites}
                onToggleFavorite={handleToggleFavoriteWithEvent}
                onSelectRecipe={setSelectedRecipe}
                onNavigateToRecipes={() => {
                  setActiveTab('recipes');
                }}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Detail Modal Overlay overlaying any screen if recipe clicked */}
      <AnimatePresence>
        {selectedRecipe && (
          <RecipeDetail
            recipe={selectedRecipe}
            isFavorite={favorites.includes(selectedRecipe.id)}
            onToggleFavorite={handleToggleFavorite}
            onClose={() => setSelectedRecipe(null)}
            onAddReview={handleAddReview}
            currentUser={currentUser}
          />
        )}
      </AnimatePresence>

      {/* Layout footer copyright banner */}
      <footer className="mt-auto bg-white border-t border-[#e9e5d9] py-8 text-center text-xs text-[#a49e93] font-mono select-none">
        <p>© 2026 Aromas & Sabores • Todos os Direitos Reservados</p>
        <p className="mt-1">Feito com carinho para gourmands, cozinheiros e apaixonados por doces</p>
      </footer>

    </div>
  );
}
