
import React from 'react';
import { NewsItem, NewsCategory } from '../types';

interface Props {
  item: NewsItem;
  onAnalyze: (item: NewsItem) => void;
  isBookmarked?: boolean;
  onToggleBookmark?: (item: NewsItem) => void;
  compact?: boolean;
}

const NewsCard: React.FC<Props> = ({ item, onAnalyze, isBookmarked = false, onToggleBookmark, compact = false }) => {
  const getCategoryStyles = (cat: NewsCategory) => {
    switch (cat) {
      case NewsCategory.FINANCE: return 'bg-amber-50 text-amber-700 border-amber-100';
      case NewsCategory.TECH: return 'bg-blue-50 text-blue-700 border-blue-100';
      case NewsCategory.FASHION: return 'bg-purple-50 text-purple-700 border-purple-100';
      case NewsCategory.SPORTS: return 'bg-orange-50 text-orange-700 border-orange-100';
      case NewsCategory.GAMING: return 'bg-cyan-50 text-cyan-700 border-cyan-100';
      case NewsCategory.LIFESTYLE: return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case NewsCategory.SHANGHAI: return 'bg-red-50 text-red-700 border-red-100';
      case NewsCategory.GLOBAL: return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      default: return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  const getCategoryName = (cat: NewsCategory) => {
    switch (cat) {
      case NewsCategory.FINANCE: return '金融风向';
      case NewsCategory.TECH: return '科技情报';
      case NewsCategory.FASHION: return '时尚情报';
      case NewsCategory.SPORTS: return '网球体育';
      case NewsCategory.GAMING: return '游戏圈';
      case NewsCategory.LIFESTYLE: return '心识生活';
      case NewsCategory.SHANGHAI: return '上海动态';
      case NewsCategory.GLOBAL: return '海外出海';
      default: return '核心资讯';
    }
  };

  return (
    <div className={`bg-white rounded-2xl md:rounded-[32px] p-5 md:p-8 transition-all duration-300 group cursor-pointer border border-gray-100 flex flex-col hover:border-blue-200 hover:shadow-xl`}>
      <div className="flex justify-between items-start mb-4 md:mb-5">
        <div className="flex items-center space-x-2 md:space-x-3">
          <span className={`px-2 md:px-3 py-0.5 md:py-1 rounded-lg text-[9px] md:text-[10px] font-black uppercase tracking-widest border ${getCategoryStyles(item.category)}`}>
            {getCategoryName(item.category)}
          </span>
          <span className="text-[9px] md:text-[10px] text-slate-300 font-bold uppercase tracking-widest">{item.timestamp}</span>
        </div>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleBookmark?.(item);
          }}
          className={`p-1.5 md:p-2.5 rounded-xl transition-all ${isBookmarked ? 'text-red-500 bg-red-50' : 'text-slate-200 hover:text-red-400 hover:bg-slate-50'}`}
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" fill={isBookmarked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>
      
      <h3 className="font-black text-slate-900 leading-snug mb-3 group-hover:text-blue-600 transition-colors text-lg md:text-2xl">
        {item.title}
      </h3>
      
      <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-4 md:mb-6 font-bold italic">
        {item.summary}
      </p>

      <div className="mb-4 md:mb-8 p-4 md:p-6 bg-slate-50 rounded-xl md:rounded-[24px] border border-slate-100 text-sm md:text-[15px] leading-relaxed md:leading-loose text-slate-700 font-medium">
        <div className="w-8 md:w-12 h-0.5 md:h-1 bg-blue-200 mb-4 md:mb-6 rounded-full"></div>
        {item.content}
      </div>

      <div className="mt-auto pt-4 md:pt-6 flex items-center justify-between border-t border-gray-50">
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar">
          {item.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-[9px] md:text-[10px] text-slate-300 font-bold uppercase tracking-widest flex-shrink-0">#{tag}</span>
          ))}
        </div>
        
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onAnalyze(item);
          }}
          className="bg-slate-900 text-white text-[10px] md:text-[12px] px-4 md:px-6 py-2 md:py-2.5 rounded-lg md:rounded-xl font-black uppercase tracking-widest shadow-lg shadow-slate-200 hover:bg-blue-600 transition-all active:scale-95 flex-shrink-0"
        >
          AI 分析
        </button>
      </div>
    </div>
  );
};

export default NewsCard;
