
export enum NewsCategory {
  FINANCE = 'FINANCE',
  TECH = 'TECH',
  FASHION = 'FASHION',
  LIFESTYLE = 'LIFESTYLE',
  SHANGHAI = 'SHANGHAI',
  GLOBAL = 'GLOBAL',
  SPORTS = 'SPORTS',
  GAMING = 'GAMING'
}

export interface NewsItem {
  id: string;
  category: NewsCategory;
  title: string;
  summary: string;
  content: string;
  tags: string[];
  timestamp: string;
  imageUrl?: string;
}

export interface MarketData {
  gold: { price: number; change: string };
  forex: { rate: number; change: string };
  stocks: { name: string; price: string; change: string }[];
}

export interface ChatMessage {
  role: 'user' | 'model' | 'thought';
  text: string;
}
