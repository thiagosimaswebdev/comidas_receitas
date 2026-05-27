import React from 'react';
import { motion } from 'motion/react';
import { Star, Clock, Utensils, Heart } from 'lucide-react';
import { Recipe } from '../types';

interface RecipeCardProps {
  key?: string;
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent, id: string) => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

export default function RecipeCard({ recipe, isFavorite, onToggleFavorite, onSelectRecipe }: RecipeCardProps) {
  // Calculate average rating
  const averageRating = recipe.reviews.length > 0
    ? (recipe.reviews.reduce((acc, rev) => acc + rev.rating, 0) / recipe.reviews.length).toFixed(1)
    : 'Novo';

  return (
    <motion.div
      id={`recipe-card-${recipe.id}`}
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-3xl border border-sleek-border overflow-hidden group hover:shadow-xl hover:shadow-sleek-dark/5 transition-shadow cursor-pointer flex flex-col h-full"
      onClick={() => onSelectRecipe(recipe)}
    >
      {/* Recipe Image & Category Header */}
      <div className="relative aspect-video w-full overflow-hidden bg-sleek-bg-alt">
        <img
          src={recipe.image}
          alt={recipe.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sleek-dark/40 via-transparent to-transparent opacity-80" />
        
        {/* Badges on Top */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider bg-sleek-bg-alt/90 backdrop-blur-sm text-sleek-dark rounded-full border border-white/25">
            {recipe.category}
          </span>
          <span className={`px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full text-white ${
            recipe.difficulty === 'Fácil' ? 'bg-[#10b981]' : recipe.difficulty === 'Médio' ? 'bg-[#f59e0b]' : 'bg-[#ef4444]'
          }`}>
            {recipe.difficulty}
          </span>
        </div>

        {/* Favorite Heart Trigger Button */}
        <button
          id={`favorite-btn-${recipe.id}`}
          onClick={(e) => onToggleFavorite(e, recipe.id)}
          className="absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all shadow-md active:scale-90 bg-white/90 hover:bg-white text-gray-800"
        >
          <Heart
            className={`w-4.5 h-4.5 transition-colors ${
              isFavorite ? 'fill-sleek-orange text-sleek-orange' : 'text-sleek-dark-muted hover:text-sleek-orange'
            }`}
          />
        </button>
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Rating and Cooking Time */}
        <div className="flex items-center justify-between text-xs text-[#878175] mb-2 font-mono">
          <div className="flex items-center space-x-1">
            <Star className="w-3.5 h-3.5 fill-[#f59e0b] text-[#f59e0b]" />
            <span className="font-semibold text-sleek-dark">{averageRating}</span>
            <span className="text-[#a49e93]">({recipe.reviews.length})</span>
          </div>
          <div className="flex items-center space-x-1 text-sleek-dark-muted">
            <Clock className="w-3.5 h-3.5" />
            <span>{recipe.prepTime + recipe.cookTime} min</span>
          </div>
        </div>

        {/* Title and Description */}
        <h3 className="font-sans text-base font-bold text-sleek-dark leading-snug tracking-tight mb-2 group-hover:text-sleek-orange transition-colors">
          {recipe.title}
        </h3>
        <p className="text-xs text-sleek-dark-muted line-clamp-2 md:line-clamp-3 mb-4 leading-relaxed font-sans flex-grow">
          {recipe.description}
        </p>

        {/* Divider and Tags */}
        <div className="pt-3 border-t border-sleek-border mt-auto">
          <div className="flex flex-wrap gap-1.5 overflow-hidden max-h-[22px]">
            {recipe.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-[10px] font-semibold font-mono rounded-md bg-sleek-bg-alt text-sleek-dark-muted border border-sleek-border"
              >
                {tag}
              </span>
            ))}
          </div>
          {/* Chef Author Signature */}
          <div className="mt-3 flex items-center justify-between">
            <span className="text-[10px] text-[#a49e93] font-mono">Por: {recipe.author}</span>
            <span className="text-[10px] text-sleek-orange font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-0.5">
              Ver receita <span className="font-sans">→</span>
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
