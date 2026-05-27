import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, Users, Star, Brain, BookOpen, Heart, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { Recipe, Review } from '../types';

interface RecipeDetailProps {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
  onAddReview: (recipeId: string, review: Omit<Review, 'id' | 'date' | 'avatar'>) => void;
  currentUser: { name: string; avatar: string };
}

export default function RecipeDetail({
  recipe,
  isFavorite,
  onToggleFavorite,
  onClose,
  onAddReview,
  currentUser
}: RecipeDetailProps) {
  const [activeTab, setActiveTab] = useState<'ingredients' | 'steps'>('ingredients');
  const [rating, setRating] = useState<number>(5);
  const [commentText, setCommentText] = useState<string>('');
  const [reviewSubmitted, setReviewSubmitted] = useState<boolean>(false);

  // Calculate average rating
  const totalReviews = recipe.reviews.length;
  const averageRating = totalReviews > 0
    ? (recipe.reviews.reduce((acc, rev) => acc + rev.rating, 0) / totalReviews).toFixed(1)
    : 'Novo';

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    onAddReview(recipe.id, {
      userName: currentUser.name || 'Gourmet Anônimo',
      rating,
      comment: commentText
    });

    setCommentText('');
    setRating(5);
    setReviewSubmitted(true);
    setTimeout(() => {
      setReviewSubmitted(false);
    }, 4000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-sleek-dark/60 backdrop-blur-sm flex justify-center items-start p-4 md:p-6 lg:p-8"
    >
      <motion.div
        initial={{ y: 50, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 50, scale: 0.95 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl shadow-sleek-dark/15 border border-sleek-border"
      >
        {/* Banner with Close Button */}
        <div className="relative h-64 sm:h-80 md:h-96 w-full bg-sleek-bg-alt">
          <img
            src={recipe.image}
            alt={recipe.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sleek-dark/70 via-sleek-dark/10 to-transparent" />
          
          {/* Transparent Action Buttons on top banner */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
            <button
              onClick={onClose}
              className="p-3 bg-white/90 hover:bg-white text-sleek-dark rounded-full shadow-lg backdrop-blur-md transition-all active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              onClick={() => onToggleFavorite(recipe.id)}
              className="px-4 py-2 bg-white/90 hover:bg-white text-sleek-dark rounded-full shadow-lg backdrop-blur-md transition-all active:scale-95 flex items-center space-x-2 text-sm font-semibold"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-sleek-orange text-sleek-orange' : 'text-gray-600'}`} />
              <span>{isFavorite ? 'Favorito' : 'Salvar'}</span>
            </button>
          </div>

          {/* Core Banner Labels bottom positioned */}
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="px-3 py-1 bg-sleek-orange rounded-full text-xs font-semibold tracking-wider uppercase">
              {recipe.category}
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mt-3 tracking-tight drop-shadow-md">
              {recipe.title}
            </h1>
            <p className="text-white/80 text-xs sm:text-sm mt-2 max-w-2xl drop-shadow">
              Por {recipe.author} • Publicada em {new Date(recipe.createdAt).toLocaleDateString('pt-BR')}
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Col 1 & 2: Main steps or ingredients */}
          <div className="col-span-1 md:col-span-2 space-y-6">
            
            {/* Introductory description */}
            <div className="border-l-4 border-sleek-orange pl-4 italic text-sleek-dark-muted text-sm sm:text-base leading-relaxed">
              "{recipe.description}"
            </div>

            {/* Inline Preparation Summary statistics */}
            <div className="bg-sleek-bg-alt border border-sleek-border rounded-2xl p-4 grid grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center">
                <Clock className="w-5 h-5 text-sleek-orange mb-1" />
                <span className="text-[10px] uppercase font-semibold font-mono text-[#878175]">Preparo</span>
                <span className="text-sm font-bold text-sleek-dark">{recipe.prepTime} min</span>
              </div>
              <div className="flex flex-col items-center border-x border-sleek-border">
                <Clock className="w-5 h-5 text-sleek-orange mb-1" />
                <span className="text-[10px] uppercase font-semibold font-mono text-[#878175]">Fogão/Forno</span>
                <span className="text-sm font-bold text-sleek-dark">{recipe.cookTime} min</span>
              </div>
              <div className="flex flex-col items-center">
                <Users className="w-5 h-5 text-sleek-orange mb-1" />
                <span className="text-[10px] uppercase font-semibold font-mono text-[#878175]">Porções</span>
                <span className="text-sm font-bold text-sleek-dark">{recipe.servings} cox</span>
              </div>
            </div>

            {/* Tab selection */}
            <div className="flex border-b border-sleek-border">
              <button
                onClick={() => setActiveTab('ingredients')}
                className={`py-3 px-6 text-sm font-bold tracking-tight border-b-2 transition-all ${
                  activeTab === 'ingredients'
                    ? 'border-sleek-orange text-sleek-orange'
                    : 'border-transparent text-[#878175] hover:text-sleek-dark'
                }`}
              >
                Ingredientes ({recipe.detailedIngredients.length})
              </button>
              <button
                onClick={() => setActiveTab('steps')}
                className={`py-3 px-6 text-sm font-bold tracking-tight border-b-2 transition-all ${
                  activeTab === 'steps'
                    ? 'border-sleek-orange text-sleek-orange'
                    : 'border-transparent text-[#878175] hover:text-sleek-dark'
                }`}
              >
                Modo de Preparo
              </button>
            </div>

            {/* Tab content inside */}
            <div>
              {activeTab === 'ingredients' ? (
                <ul className="space-y-3">
                  {recipe.detailedIngredients.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center space-x-3 py-2 border-b border-sleek-border last:border-0"
                    >
                      <span className="w-2 h-2 rounded-full bg-sleek-orange/50 flex-shrink-0" />
                      <div className="flex justify-between w-full text-sm">
                        <span className="text-sleek-dark font-medium">{item.name}</span>
                        <span className="text-sleek-dark-muted font-mono font-medium">{item.amount}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <ol className="space-y-4">
                  {recipe.instructions.map((step, index) => (
                    <li key={index} className="flex space-x-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-sleek-orange/10 text-sleek-orange font-bold font-mono text-sm flex items-center justify-center">
                        {index + 1}
                      </span>
                      <p className="text-sm text-sleek-dark leading-relaxed pt-1">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </div>

            {/* Quick tags display */}
            <div className="flex flex-wrap gap-2 pt-4">
              {recipe.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 font-mono text-xs font-semibold rounded-full bg-sleek-bg-alt border border-sleek-border text-sleek-dark-muted"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Col 3: Side Section - Reviews & Cooking Notes */}
          <div className="space-y-6">
            
            {/* Average score card */}
            <div className="bg-sleek-bg-alt border border-sleek-border rounded-2xl p-5 text-center">
              <span className="text-sm font-semibold uppercase text-sleek-dark-muted font-mono block mb-1">Avaliação Geral</span>
              <div className="inline-flex items-center space-x-2">
                <Star className="w-7 h-7 fill-[#f59e0b] text-[#f59e0b]" />
                <span className="text-3xl font-bold font-serif text-sleek-dark">{averageRating}</span>
              </div>
              <span className="text-xs text-[#a49e93] block mt-1">Com base em {totalReviews} opiniões</span>
            </div>

            {/* Reviews display list */}
            <div>
              <h3 className="text-sm font-bold text-sleek-dark uppercase tracking-wider font-mono border-b border-sleek-border pb-2 mb-3">
                Comentários ({totalReviews})
              </h3>
              
              <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
                {recipe.reviews.map((rev) => (
                  <div key={rev.id} className="border-b border-sleek-border pb-3 last:border-0 text-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <img
                          src={rev.avatar}
                          alt={rev.userName}
                          referrerPolicy="no-referrer"
                          className="w-6 h-6 rounded-full object-cover"
                        />
                        <span className="font-semibold text-gray-800">{rev.userName}</span>
                      </div>
                      <div className="flex items-center text-[#f59e0b]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-2.5 h-2.5 ${i < rev.rating ? 'fill-[#f59e0b]' : 'text-gray-200'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sleek-dark-muted mt-1 leading-relaxed">{rev.comment}</p>
                    <span className="text-[10px] text-[#a49e93] block mt-1">{new Date(rev.date).toLocaleDateString('pt-BR')}</span>
                  </div>
                ))}
                {totalReviews === 0 && (
                  <div className="text-center py-6 text-xs text-[#a49e93] italic">
                    Nenhuma avaliação ainda. Seja o primeiro a opinar!
                  </div>
                )}
              </div>
            </div>

            {/* Form writing reviews */}
            <div className="bg-sleek-bg-alt border border-sleek-border p-4 rounded-2xl">
              <h4 className="text-xs font-bold text-sleek-dark uppercase tracking-wide font-mono mb-2">
                Diga o que achou
              </h4>
              <form onSubmit={handleSubmitReview} className="space-y-3">
                {/* Star level selector */}
                <div className="flex items-center space-x-1.5">
                  <span className="text-xs text-sleek-dark-muted">Sua nota:</span>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-0.5 focus:outline-none focus:scale-110 transition-transform"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= rating ? 'fill-[#f59e0b] text-[#f59e0b]' : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actual review feedback text */}
                <textarea
                  id="recipe-review-textbox"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Escreva sua experiência..."
                  rows={3}
                  className="w-full text-xs p-2.5 rounded-xl border border-sleek-border bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-sleek-orange"
                />

                <button
                  type="submit"
                  className="w-full py-2 bg-sleek-orange hover:bg-sleek-orange-hover active:scale-95 text-white text-xs font-semibold rounded-xl tracking-wide uppercase transition-all flex items-center justify-center space-x-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Enviar Avaliação</span>
                </button>
              </form>

              <AnimatePresence>
                {reviewSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-2.5 p-2 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-center flex items-center justify-center space-x-1 text-[11px]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Obrigado! Sua avaliação foi adicionada.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </motion.div>
    </motion.div>
  );
}
