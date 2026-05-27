export interface Review {
  id: string;
  userName: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string; // 'Acompanhamento' | 'Prato Principal' | 'Sobremesa' | 'Massas' | 'Lanche'
  ingredients: string[]; // Standard raw list of ingredients for searching
  detailedIngredients: { name: string; amount: string }[]; // Formatted listing
  instructions: string[];
  prepTime: number; // in minutes
  cookTime: number; // in minutes
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  servings: number;
  tags: string[]; // e.g., 'Vegano', 'Sem Glúten', 'Sem Lactose', 'Chocolate', 'Rápido'
  reviews: Review[];
  author: string;
  createdAt: string;
  isUserCreated?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  readTime: number; // in minutes
  date: string;
  author: string;
  likes: number;
}

export interface UserPreferences {
  name: string;
  avatar: string;
  experienceLevel: 'Iniciante' | 'Intermediário' | 'Chef Profissional';
  dietaryRestrictions: string[]; // e.g. ['Vegano', 'Sem Glúten', 'Sem Lactose']
  bio: string;
}
