import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, Clock, Users, ChefHat, CheckCircle2, Image as ImageIcon, Send, Sparkles } from 'lucide-react';
import { Recipe } from '../types';

interface ShareRecipeFormProps {
  onAddRecipe: (recipe: Recipe) => void;
  currentUser: { name: string };
  onSuccessRedirect: () => void;
}

const PRESET_IMAGES = [
  { name: '🧁 Brownie Crepitoso', url: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&q=80&w=600' },
  { name: '🍝 Fettuccine Rústico', url: 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&q=80&w=600' },
  { name: '🍔 Burguer de Fogo', url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600' },
  { name: '🍓 Torta Cheesecake', url: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600' }
];

export default function ShareRecipeForm({ onAddRecipe, currentUser, onSuccessRedirect }: ShareRecipeFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Sobremesa');
  const [difficulty, setDifficulty] = useState<'Fácil' | 'Médio' | 'Difícil'>('Fácil');
  const [prepTime, setPrepTime] = useState(15);
  const [cookTime, setCookTime] = useState(20);
  const [servings, setServings] = useState(4);
  
  // Dynamic ingredients builders
  const [ingName, setIngName] = useState('');
  const [ingAmount, setIngAmount] = useState('');
  const [detailedIngredients, setDetailedIngredients] = useState<{ name: string; amount: string }[]>([]);

  // Steps builder
  const [stepText, setStepText] = useState('');
  const [instructions, setInstructions] = useState<string[]>([]);

  // Tags builder
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(['Receita do Usuário']);

  // Selected or custom image
  const [imageUrl, setImageUrl] = useState(PRESET_IMAGES[0].url);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddIngredient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ingName.trim() || !ingAmount.trim()) return;
    setDetailedIngredients([...detailedIngredients, { name: ingName.trim(), amount: ingAmount.trim() }]);
    setIngName('');
    setIngAmount('');
    
    // Focus ingredient input for rapid addition
    const el = document.getElementById('ing-name-input');
    if (el) el.focus();
  };

  const handleRemoveIngredient = (index: number) => {
    setDetailedIngredients(detailedIngredients.filter((_, idx) => idx !== index));
  };

  const handleAddInstructionStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stepText.trim()) return;
    setInstructions([...instructions, stepText.trim()]);
    setStepText('');
  };

  const handleRemoveInstructionStep = (index: number) => {
    setInstructions(instructions.filter((_, idx) => idx !== index));
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const cleaned = tagInput.trim().replace(',', '');
      if (cleaned && !tags.includes(cleaned)) {
        setTags([...tags, cleaned]);
        setTagInput('');
      }
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleSubmitAll = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !description.trim()) {
      alert('Por favor preencha o título e a descrição da sua obra de arte culinária!');
      return;
    }
    if (detailedIngredients.length === 0) {
      alert('Favor incluir pelo menos 1 ingrediente à receita.');
      return;
    }
    if (instructions.length === 0) {
      alert('Favor detalhar pelo menos 1 passo de execução no modo de preparo.');
      return;
    }

    const finalImage = customImageUrl.trim() || imageUrl;

    const newRecipe: Recipe = {
      id: `user-recipe-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      image: finalImage,
      category,
      ingredients: detailedIngredients.map((i) => i.name.toLowerCase()), // Simple search keys
      detailedIngredients,
      instructions,
      prepTime: Number(prepTime),
      cookTime: Number(cookTime),
      difficulty,
      servings: Number(servings),
      tags,
      reviews: [],
      author: currentUser.name,
      createdAt: new Date().toISOString().split('T')[0],
      isUserCreated: true
    };

    onAddRecipe(newRecipe);
    setShowSuccess(true);

    // After success, wait 2 seconds and switch tab
    setTimeout(() => {
      setShowSuccess(false);
      onSuccessRedirect();
    }, 2000);
  };

  return (
    <div id="share-creations-recipe-flow" className="max-w-4xl mx-auto pb-12">
      
      {/* Dynamic Success Prompt Toast Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          >
            <div className="bg-white rounded-3xl p-8 max-w-sm text-center border border-sleek-border shadow-2xl">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-800">Criação Compartilhada!</h3>
              <p className="text-xs text-sleek-dark-muted mt-2 leading-relaxed font-sans">
                Parabéns! Sua receita de <strong>{title}</strong> foi catalogada com sucesso e já está disponível na lista de Receitas e para pesquisa na Despensa inteligente!
              </p>
              <div className="mt-4 flex items-center justify-center space-x-1.5 text-xs text-sleek-orange font-mono leading-none">
                <span className="w-2 h-2 rounded-full bg-sleek-orange animate-ping" />
                <span>Formatando cozinha virtual...</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-sleek-bg-alt border border-sleek-border rounded-3xl p-6 sm:p-8 mb-8 text-center max-w-2xl mx-auto">
        <div className="inline-flex p-3 bg-sleek-orange/5 rounded-2xl border border-sleek-orange/10 text-sleek-orange mb-3">
          <Sparkles className="w-6 h-6" />
        </div>
        <h2 className="font-sans text-2xl sm:text-3xl font-bold text-sleek-dark tracking-tight">
          Compartilhe sua Obra-Prima Culinária
        </h2>
        <p className="text-sm text-sleek-dark-muted mt-2 leading-relaxed max-w-lg mx-auto font-sans">
          Crie receitas de pratos saborosos, sobremesas deliciosas ou segredos de família. Sua criação será mostrada a todos com design profissional na hora!
        </p>
      </div>

      <form onSubmit={handleSubmitAll} className="space-y-8 bg-white border border-sleek-border p-6 sm:p-8 rounded-3xl">
        
        {/* Step 1: Basic Information */}
        <div className="space-y-4">
          <h3 className="font-sans text-lg font-bold text-sleek-dark border-b border-sleek-border pb-2 flex items-center gap-2">
            <ChefHat className="w-5 h-5 text-sleek-orange" />
            <span>1. Informações Básicas da Receita</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#878175] uppercase tracking-wider font-mono mb-1.5">Nome do Prato / Doce</label>
              <input
                id="share-recipe-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Torta de Maçã Especial da Vovó"
                className="w-full text-sm px-4 py-2.5 rounded-xl border border-sleek-border bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-sleek-orange"
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-[#878175] uppercase tracking-wider font-mono mb-1.5">Categoria Principal</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-sm px-4 py-2.5 rounded-xl border border-sleek-border bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-sleek-orange font-medium"
              >
                <option value="Sobremesa">Sobremesa</option>
                <option value="Prato Principal">Prato Principal</option>
                <option value="Massas">Massa / Macarrão</option>
                <option value="Acompanhamento">Acompanhamento</option>
                <option value="Lanche">Lanche / Salgado</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#878175] uppercase tracking-wider font-mono mb-1.5">Introdução / Descrição</label>
            <textarea
              id="share-recipe-desc"
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Escreva uma breve introdução que dê água na boca sobre o prato, as texturas, os perfumes ou a história dessa maravilha..."
              className="w-full text-sm p-4 rounded-xl border border-sleek-border bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-sleek-orange"
            />
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-sleek-bg-alt p-4 rounded-2xl border border-sleek-border">
            <div>
              <label className="block text-[10px] font-bold text-[#878175] uppercase tracking-wider font-mono mb-1">Preparo (min)</label>
              <input
                type="number"
                min={1}
                value={prepTime}
                onChange={(e) => setPrepTime(Number(e.target.value))}
                className="w-full text-xs px-3 py-2 rounded-lg border border-sleek-border bg-white text-sleek-dark font-bold font-mono focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-[#878175] uppercase tracking-wider font-mono mb-1">Cozimento (min)</label>
              <input
                type="number"
                min={0}
                value={cookTime}
                onChange={(e) => setCookTime(Number(e.target.value))}
                className="w-full text-xs px-3 py-2 rounded-lg border border-sleek-border bg-white text-sleek-dark font-bold font-mono focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-[#878175] uppercase tracking-wider font-mono mb-1">Rendimento porções</label>
              <input
                type="number"
                min={1}
                value={servings}
                onChange={(e) => setServings(Number(e.target.value))}
                className="w-full text-xs px-3 py-2 rounded-lg border border-sleek-border bg-white text-sleek-dark font-bold font-mono focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-[#878175] uppercase tracking-wider font-mono mb-1">Nível de Dificuldade</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="w-full text-xs px-2 py-2 rounded-lg border border-sleek-border bg-white text-sleek-dark font-extrabold focus:outline-none"
              >
                <option value="Fácil">Fácil</option>
                <option value="Médio">Médio</option>
                <option value="Difícil">Difícil</option>
              </select>
            </div>
          </div>
        </div>

        {/* Step 2: Ingredient Listbuilder */}
        <div className="space-y-4">
          <h3 className="font-sans text-lg font-bold text-sleek-dark border-b border-sleek-border pb-2 flex items-center gap-2">
            <Plus className="w-5 h-5 text-sleek-orange" />
            <span>2. Ingredientes e Medidas</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#878175] uppercase tracking-wider font-mono mb-1.5">Descrição do Ingrediente</label>
              <input
                id="ing-name-input"
                type="text"
                value={ingName}
                onChange={(e) => setIngName(e.target.value)}
                placeholder="Ex: Cacau 100% solúvel em pó"
                className="w-full text-sm px-4 py-2.5 rounded-xl border border-sleek-border bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-sleek-orange"
              />
            </div>
            
            <div className="flex space-x-2">
              <div className="flex-grow">
                <label className="block text-xs font-bold text-[#878175] uppercase tracking-wider font-mono mb-1.5">Qtd / Medida</label>
                <input
                  type="text"
                  value={ingAmount}
                  onChange={(e) => setIngAmount(e.target.value)}
                  placeholder="Ex: 100g ou 2 colheres"
                  className="w-full text-sm px-3 py-2.5 rounded-xl border border-sleek-border bg-white text-sleek-dark font-mono focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={handleAddIngredient}
                className="p-3 bg-sleek-dark text-white hover:bg-sleek-orange rounded-xl self-end transition-all focus:scale-95 cursor-pointer flex items-center justify-center shadow"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Table display of accumulated ingredients */}
          {detailedIngredients.length > 0 ? (
            <div className="border border-sleek-border rounded-2xl overflow-hidden">
              <div className="bg-sleek-bg-alt px-4 py-2 text-xs font-bold font-mono text-[#878175] border-b border-sleek-border flex justify-between">
                <span>Ingrediente</span>
                <span>Ações</span>
              </div>
              <ul className="divide-y divide-sleek-border bg-white">
                {detailedIngredients.map((item, index) => (
                  <li key={index} className="px-4 py-3 flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-gray-800 font-medium">{item.name} — <span className="font-mono text-[#878175]">{item.amount}</span></span>
                    <button
                      type="button"
                      onClick={() => handleRemoveIngredient(index)}
                      className="p-1 px-2.5 text-xs text-red-500 hover:bg-red-50 rounded-lg flex items-center space-x-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Retirar</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-xs text-[#878175] italic bg-yellow-50/50 border border-yellow-101 p-3 rounded-xl text-center">
              Ainda não forneceu nenhum ingrediente. Adicione-os acima!
            </p>
          )}
        </div>

        {/* Step 3: Instructions Preparation steps listbuilder */}
        <div className="space-y-4">
          <h3 className="font-sans text-lg font-bold text-sleek-dark border-b border-sleek-border pb-2 flex items-center gap-2">
            <Plus className="w-5 h-5 text-sleek-orange" />
            <span>3. Modo de Preparo (Passo-a-Passo)</span>
          </h3>

          <div className="flex flex-col sm:flex-row gap-3 items-end">
            <div className="flex-grow w-full">
              <label className="block text-xs font-bold text-[#878175] uppercase tracking-wider font-mono mb-1.5">Instruções do Passo</label>
              <textarea
                rows={2}
                value={stepText}
                onChange={(e) => setStepText(e.target.value)}
                placeholder="Ex: Derreta a manteiga junto com o doce de leite no microondas por 40 segundos e misture até alisar..."
                className="w-full text-sm p-3 rounded-xl border border-sleek-border bg-white text-gray-800 focus:outline-none focus:ring-1 focus:ring-sleek-orange"
              />
            </div>
            <button
              type="button"
              onClick={handleAddInstructionStep}
              className="w-full sm:w-auto px-4 py-3 bg-sleek-dark text-white hover:bg-sleek-orange rounded-xl transition-all font-semibold flex items-center justify-center space-x-1 shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Adicionar Passo</span>
            </button>
          </div>

          {/* Table display steps */}
          {instructions.length > 0 ? (
            <div className="border border-sleek-border rounded-2xl overflow-hidden">
              <div className="bg-sleek-bg-alt px-4 py-2 text-xs font-bold font-mono text-[#878175] border-b border-sleek-border">
                Passos Ordenados de Execução
              </div>
              <ol className="divide-y divide-sleek-border bg-white">
                {instructions.map((step, index) => (
                  <li key={index} className="p-4 flex items-start justify-between gap-4">
                    <div className="flex gap-3 items-start">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-sleek-orange/10 text-sleek-orange font-bold font-mono text-xs flex items-center justify-center mt-0.5">
                        {index + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-gray-701 leading-relaxed pt-0.5">{step}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveInstructionStep(index)}
                      className="p-1 px-2.5 text-xs text-red-500 hover:bg-red-50 rounded-lg flex items-center gap-1.5 self-center"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Retirar</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <p className="text-xs text-[#878175] italic bg-yellow-50/50 border border-yellow-101 p-3 rounded-xl text-center">
              Nenhuma instrução adicionada. Detalhe como preparar o prato passo-a-passo no campo acima!
            </p>
          )}
        </div>

        {/* Step 4: Tag & Visual Image Selector */}
        <div className="space-y-6">
          <h3 className="font-sans text-lg font-bold text-sleek-dark border-b border-sleek-border pb-2 flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-sleek-orange" />
            <span>4. Imagem & Tags</span>
          </h3>

          {/* High-quality Preloaded Cover Selector */}
          <div>
            <span className="block text-xs font-bold text-[#878175] uppercase tracking-wider font-mono mb-2.5">
              Escolha uma capa profissional predefinida
            </span>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {PRESET_IMAGES.map((img) => {
                const isSelected = imageUrl === img.url && !customImageUrl;
                return (
                  <button
                    key={img.name}
                    type="button"
                    onClick={() => {
                      setImageUrl(img.url);
                      setCustomImageUrl('');
                    }}
                    className={`relative aspect-video rounded-xl overflow-hidden border-2 text-left p-0 transition-all ${
                      isSelected ? 'border-sleek-orange scale-[1.02] shadow-md' : 'border-transparent opacity-85 hover:opacity-100'
                    }`}
                  >
                    <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/45 flex items-end p-2">
                      <span className="text-[10px] text-white font-bold tracking-tight">{img.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Or custom Unsplash link */}
          <div>
            <label className="block text-xs font-bold text-[#878175] uppercase tracking-wider font-mono mb-1.5">Ou cole um Link/URL de Imagem personalizado</label>
            <input
              type="url"
              value={customImageUrl}
              onChange={(e) => setCustomImageUrl(e.target.value)}
              placeholder="Ex: https://images.unsplash.com/photo-..."
              className="w-full text-sm px-4 py-2.5 rounded-xl border border-sleek-border bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-sleek-orange"
            />
            <span className="text-[10px] text-[#a49e93] block mt-1">Insira um link de imagem do Unsplash ou outra URL válida. Fornecerá um acabamento perfeito.</span>
          </div>

          {/* Tags input builder */}
          <div>
            <label className="block text-xs font-bold text-[#878175] uppercase tracking-wider font-mono mb-1.5">Adicionar Tags (Pressione Enter ou Vírgula)</label>
            <div className="flex flex-wrap gap-2 p-2 px-3 border border-sleek-border bg-white rounded-xl min-h-[46px] items-center">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs font-medium font-mono rounded-lg bg-sleek-bg-alt border border-sleek-border text-sleek-dark flex items-center space-x-1.5"
                >
                  <span>#{tag}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="text-[#878175] hover:text-red-500 font-bold focus:outline-none"
                  >
                    ×
                  </button>
                </span>
              ))}
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                placeholder="Ex: Vegano, Rápido, Doce"
                className="outline-none h-full text-sm flex-grow min-w-[120px]"
              />
            </div>
          </div>
        </div>

        {/* Submit action */}
        <div className="pt-6 border-t border-sleek-border flex justify-end">
          <button
            type="submit"
            className="px-8 py-3.5 bg-sleek-orange hover:bg-sleek-orange-hover active:scale-95 text-white text-sm font-bold tracking-wider uppercase rounded-xl shadow-lg shadow-sleek-orange/15 transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Compartilhar Receita</span>
          </button>
        </div>

      </form>
    </div>
  );
}
