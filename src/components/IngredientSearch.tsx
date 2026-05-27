import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, Star, Search, CheckCircle2, RotateCcw, Sparkles, ChefHat, Clock } from 'lucide-react';
import { Recipe } from '../types';
import RecipeCard from './RecipeCard';

interface IngredientSearchProps {
  recipes: Recipe[];
  favorites: string[];
  onToggleFavorite: (e: React.MouseEvent, id: string) => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

// Popular ingredients categorized for effortless selection
const POPULAR_INGREDIENTS = [
  {
    category: '🧁 Doces & Confeitaria',
    items: ['doce de leite', 'açúcar', 'açúcar mascavo', 'sorvete de creme', 'morangos', 'framboesa', 'mirtilo', 'pistache', 'geléia de damasco', 'canela']
  },
  {
    category: '🥩 Proteínas, Massas & Grãos',
    items: ['ovo', 'gema', 'arroz arbório', 'farinha de trigo', 'massa folhada']
  },
  {
    category: '🧀 Laticínios & Óleos',
    items: ['manteiga', 'queijo parmesão', 'creme de leite fresco', 'azeite trufado']
  },
  {
    category: '🍄 Legumes, Cogumelos & Ervas',
    items: ['batata doce', 'shimeji', 'shiitake', 'cogumelo paris', 'cebola', 'alho', 'folhas de sálvia', 'nozes', 'maçã']
  }
];

export default function IngredientSearch({
  recipes,
  favorites,
  onToggleFavorite,
  onSelectRecipe
}: IngredientSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('Todos');
  const [minRating, setMinRating] = useState<number>(0);

  // Toggle selected ingredient
  const handleToggleIngredient = (ingredient: string) => {
    if (selectedIngredients.includes(ingredient)) {
      setSelectedIngredients(selectedIngredients.filter((i) => i !== ingredient));
    } else {
      setSelectedIngredients([...selectedIngredients, ingredient]);
    }
  };

  // Clear all ingredient and rating filters
  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedIngredients([]);
    setSelectedCategory('Todos');
    setSelectedDifficulty('Todos');
    setMinRating(0);
  };

  // Extract all categories in recipes
  const categories = useMemo(() => {
    const list = new Set(recipes.map((r) => r.category));
    return ['Todos', ...Array.from(list)];
  }, [recipes]);

  // Compute matched recipes with score calculation
  const filteredRecipesWithScores = useMemo(() => {
    return recipes
      .map((recipe) => {
        // Calculate average rating
        const avgRating = recipe.reviews.length > 0
          ? recipe.reviews.reduce((acc, rev) => acc + rev.rating, 0) / recipe.reviews.length
          : 0;

        // Count match ratio for ingredients
        let matchCount = 0;
        if (selectedIngredients.length > 0) {
          // Normalize ingredient string names for matching robustness
          const recipeIngsNormalized = recipe.ingredients.map(i => i.toLowerCase().trim());
          selectedIngredients.forEach((selected) => {
            const normalizedSelected = selected.toLowerCase().trim();
            // Check if recipe ingredients list contains this ingredient
            if (recipeIngsNormalized.some(ri => ri.includes(normalizedSelected) || normalizedSelected.includes(ri))) {
              matchCount++;
            }
          });
        }

        const matchPercentage = selectedIngredients.length > 0
          ? Math.round((matchCount / selectedIngredients.length) * 100)
          : 100;

        return {
          recipe,
          avgRating,
          matchCount,
          matchPercentage
        };
      })
      .filter(({ recipe, avgRating, matchCount }) => {
        // 1. Text Search query filter
        const query = searchTerm.toLowerCase();
        const matchesText =
          recipe.title.toLowerCase().includes(query) ||
          recipe.description.toLowerCase().includes(query) ||
          recipe.tags.some((t) => t.toLowerCase().includes(query)) ||
          recipe.ingredients.some((i) => i.toLowerCase().includes(query));

        // 2. Category filter
        const matchesCategory =
          selectedCategory === 'Todos' || recipe.category === selectedCategory;

        // 3. Difficulty filter
        const matchesDifficulty =
          selectedDifficulty === 'Todos' || recipe.difficulty === selectedDifficulty;

        // 4. Rating filter
        const matchesRating = minRating === 0 || avgRating >= minRating;

        // 5. Selected ingredients threshold: if ingredients selected, must match at least 1 ingredient
        const matchesIngredients =
          selectedIngredients.length === 0 || matchCount > 0;

        return matchesText && matchesCategory && matchesDifficulty && matchesRating && matchesIngredients;
      })
      // Sort: highest ingredient match density first, then by rating
      .sort((a, b) => {
        if (selectedIngredients.length > 0 && b.matchCount !== a.matchCount) {
          return b.matchCount - a.matchCount;
        }
        return b.avgRating - a.avgRating;
      });
  }, [recipes, searchTerm, selectedIngredients, selectedCategory, selectedDifficulty, minRating]);

  return (
    <div id="ingredient-suprema-search-view" className="space-y-8 pb-10">
      
      {/* Search Header Banner */}
      <div className="bg-sleek-bg-alt border border-sleek-border rounded-3xl p-6 sm:p-8">
        <div className="max-w-3xl">
          <div className="flex items-center space-x-2 text-sleek-orange mb-2 font-mono text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Filtro Inteligente</span>
          </div>
          <h2 className="font-sans text-2xl sm:text-3xl font-bold text-sleek-dark tracking-tight">
            Busca Avançada por Ingredientes
          </h2>
          <p className="text-sm text-sleek-dark-muted mt-1.5 leading-relaxed">
            Selecione o que você tem na sua cozinha e nossa busca calculará quais receitas de refeições e doces combinam perfeitamente com os seus insumos!
          </p>
        </div>

        {/* Free text search bar */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-[#878175]" />
            <input
              id="search-input-text"
              type="text"
              placeholder="Digite um ingrediente, tag ou prato... (Ex: Doce de leite, Massa, Vegetariano)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-sleek-border bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-sleek-orange/20 focus:border-sleek-orange"
            />
          </div>
          <button
            onClick={handleResetFilters}
            className="px-4 py-3 bg-white border border-sleek-border hover:bg-sleek-bg-alt text-sleek-dark-muted text-sm font-semibold rounded-xl flex items-center justify-center space-x-2 hover:text-sleek-dark transition-all duration-200"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Limpar Filtros</span>
          </button>
        </div>
      </div>

      {/* Advanced Ingredient Select Pantry */}
      <div className="bg-white border border-sleek-border rounded-3xl p-6">
        <h3 className="font-sans text-lg font-bold text-sleek-dark mb-4 flex items-center gap-2">
          <ChefHat className="w-5 h-5 text-sleek-orange" />
          <span>Sua Despensa Virtual</span>
          {selectedIngredients.length > 0 && (
            <span className="text-xs font-mono font-bold text-sleek-orange bg-sleek-orange/5 border border-sleek-orange/20 px-2.5 py-0.5 rounded-full ml-2">
              {selectedIngredients.length} ativos
            </span>
          )}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {POPULAR_INGREDIENTS.map((cat, idx) => (
            <div key={idx} className="space-y-2.5">
              <span className="text-[11px] font-bold font-mono text-[#878175] uppercase tracking-wider block">
                {cat.category}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {cat.items.map((ing) => {
                  const isSelected = selectedIngredients.includes(ing);
                  return (
                    <button
                      key={ing}
                      onClick={() => handleToggleIngredient(ing)}
                      className={`px-2.5 py-1 text-xs rounded-lg font-medium border transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-sleek-orange border-sleek-orange text-white font-semibold shadow-sm'
                          : 'bg-white border-sleek-border text-sleek-dark-muted hover:border-sleek-orange/30 hover:bg-sleek-bg'
                      }`}
                    >
                      {ing}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Secondary filter controls (Category, Difficulty, Ratings) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-sleek-bg-alt border border-sleek-border p-5 rounded-2xl">
        {/* Category picker */}
        <div>
          <label className="block text-xs font-bold text-sleek-dark-muted uppercase tracking-wider font-mono mb-1.5">Categoria</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full text-xs p-2.5 bg-white border border-sleek-border rounded-xl text-sleek-dark font-semibold focus:outline-none focus:ring-1 focus:ring-sleek-orange"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Difficulty picker */}
        <div>
          <label className="block text-xs font-bold text-sleek-dark-muted uppercase tracking-wider font-mono mb-1.5">Dificuldade</label>
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="w-full text-xs p-2.5 bg-white border border-sleek-border rounded-xl text-sleek-dark font-semibold focus:outline-none focus:ring-1 focus:ring-sleek-orange"
          >
            <option value="Todos">Todas as Dificuldades</option>
            <option value="Fácil">Fácil</option>
            <option value="Médio">Médio</option>
            <option value="Difícil">Difícil</option>
          </select>
        </div>

        {/* Min rating picker */}
        <div>
          <label className="block text-xs font-bold text-sleek-dark-muted uppercase tracking-wider font-mono mb-1.5">Avaliação Mínima</label>
          <div className="flex items-center space-x-1 py-1 px-2.5 bg-white border border-sleek-border rounded-xl h-[38px]">
            {[0, 3, 4, 5].map((stars) => (
              <button
                key={stars}
                onClick={() => setMinRating(stars)}
                className={`flex-grow h-full text-[11px] font-bold font-mono transition-colors rounded-lg flex items-center justify-center space-x-0.5 ${
                  minRating === stars
                    ? 'bg-sleek-orange text-white'
                    : 'text-sleek-dark-muted hover:bg-gray-100 hover:text-sleek-dark'
                }`}
              >
                <span>{stars === 0 ? 'Todas' : `${stars}+`}</span>
                {stars > 0 && <Star className="w-2.5 h-2.5 fill-current" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search results banner and list */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-sleek-border pb-3">
          <h3 className="font-sans text-lg font-bold text-sleek-dark">
            Resultados Localizados ({filteredRecipesWithScores.length})
          </h3>
          <span className="text-xs text-[#878175] font-mono">
            Mostrando do melhor match para o menor
          </span>
        </div>

        {/* Recipes match list view */}
        {filteredRecipesWithScores.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipesWithScores.map(({ recipe, matchPercentage }) => (
              <div key={recipe.id} className="relative">
                {selectedIngredients.length > 0 && (
                  <div className="absolute top-2 right-12 z-10 px-2.5 py-1 text-[10px] font-bold font-mono bg-[#10b981] text-white rounded-lg shadow-md flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{matchPercentage}% dos Ingredientes</span>
                  </div>
                )}
                <RecipeCard
                  recipe={recipe}
                  isFavorite={favorites.includes(recipe.id)}
                  onToggleFavorite={onToggleFavorite}
                  onSelectRecipe={onSelectRecipe}
                />
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-sleek-bg-alt border border-dashed border-sleek-border rounded-3xl"
          >
            <div className="w-16 h-16 bg-sleek-dark/5 rounded-full flex items-center justify-center mx-auto text-sleek-orange mb-4">
              <Filter className="w-6 h-6" />
            </div>
            <h4 className="font-sans text-base font-bold text-sleek-dark">Nenhum prato correspondente encontrado</h4>
            <p className="text-xs text-[#878175] mt-1 max-w-md mx-auto leading-relaxed">
              Tente selecionar outros ingredientes da sua despensa ou reduza os filtros de avaliação mínima e categorias para ampliar sua busca.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-4 px-4 py-2 bg-sleek-orange text-white text-xs font-bold rounded-xl tracking-wide uppercase hover:bg-orange-700"
            >
              Resetar Despensa
            </button>
          </motion.div>
        )}
      </div>

    </div>
  );
}
