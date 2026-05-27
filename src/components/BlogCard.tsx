import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThumbsUp, Clock, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogCardProps {
  key?: string;
  post: BlogPost;
  onLike: (id: string) => void;
}

export default function BlogCard({ post, onLike }: BlogCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasLiked, setHasLiked] = useState(false);

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!hasLiked) {
      onLike(post.id);
      setHasLiked(true);
    }
  };

  return (
    <motion.div
      id={`blog-card-${post.id}`}
      layout
      className="bg-white rounded-3xl border border-sleek-border overflow-hidden hover:shadow-lg transition-all"
    >
      <div className="md:flex">
        {/* Post Image Banner */}
        <div className="md:w-1/3 relative h-48 md:h-auto overflow-hidden bg-sleek-bg-alt">
          <img
            src={post.image}
            alt={post.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold font-mono tracking-widest uppercase bg-sleek-orange text-white rounded-md shadow-sm">
            {post.category}
          </span>
        </div>

        {/* Post Details Content */}
        <div className="p-6 md:w-2/3 flex flex-col justify-between">
          <div>
            {/* Header metrics */}
            <div className="flex items-center space-x-4 text-[11px] text-[#878175] font-mono mb-2">
              <span className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-sleek-orange" />
                <span>{new Date(post.date).toLocaleDateString('pt-BR')}</span>
              </span>
              <span className="flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5 text-sleek-orange" />
                <span>{post.readTime} min de leitura</span>
              </span>
            </div>

            {/* Title */}
            <h3 className="font-sans text-lg font-bold text-sleek-dark mb-2 leading-tight hover:text-sleek-orange transition-colors">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-sm text-sleek-dark-muted font-sans leading-relaxed mb-4">
              {post.excerpt}
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-sleek-border mt-auto">
            {/* Author */}
            <span className="text-xs text-[#a49e93] font-mono">Por: {post.author}</span>

            {/* Interaction Buttons row */}
            <div className="flex items-center space-x-4">
              <button
                onClick={handleLikeClick}
                disabled={hasLiked}
                className={`flex items-center space-x-1 text-xs font-semibold px-2.5 py-1 rounded-full border transition-all ${
                  hasLiked
                    ? 'bg-sleek-orange/5 border-sleek-orange/20 text-sleek-orange'
                    : 'bg-white border-sleek-border text-sleek-dark-muted hover:text-sleek-orange hover:border-sleek-orange/30'
                }`}
              >
                <ThumbsUp className={`w-3.5 h-3.5 ${hasLiked ? 'fill-sleek-orange' : ''}`} />
                <span className="font-mono">{post.likes}</span>
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center space-x-1 text-xs text-sleek-orange font-bold hover:underline py-1"
              >
                <span>{isOpen ? 'Recolher' : 'Ler completo'}</span>
                {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Read Content Block */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-sleek-bg-alt border-t border-sleek-border"
          >
            <div className="p-6 md:p-8 max-w-3xl mx-auto space-y-4 text-sm text-sleek-dark leading-relaxed font-sans prose prose-amber">
              {post.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('###')) {
                  return (
                    <h4 key={index} className="font-sans text-base font-bold text-sleek-dark pt-2">
                      {paragraph.replace('###', '').trim()}
                    </h4>
                  );
                }
                if (paragraph.startsWith('*')) {
                  return (
                    <div key={index} className="pl-4 border-l-2 border-sleek-orange py-1 my-2 bg-white/50 rounded-r-lg p-2">
                      {paragraph.replace('*', '').trim()}
                    </div>
                  );
                }
                return (
                  <p key={index} className="whitespace-pre-line text-sleek-dark-muted">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
