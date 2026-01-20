
import React, { useState, useMemo, useEffect } from 'react';
import { NEWS_DATA, MOCK_MARKET } from './constants';
import { NewsItem, NewsCategory } from './types';
import MarketTicker from './components/MarketTicker';
import NewsCard from './components/NewsCard';
import ChatBot from './components/ChatBot';
import DailyWords from './components/DailyWords';
import { getDeepInsight, refreshDailyNews } from './services/geminiService';

const App: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>(NEWS_DATA);
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory | 'ALL' | 'BOOKMARKS'>('ALL');
  const [insight, setInsight] = useState<{title: string, content: string} | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [detailLevel, setDetailLevel] = useState(1);

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('daily_pulse_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('daily_pulse_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const toggleBookmark = (item: NewsItem) => {
    setBookmarks(prev => 
      prev.includes(item.id) 
        ? prev.filter(id => id !== item.id) 
        : [...prev, item.id]
    );
  };

  const bookmarkedItems = useMemo(() => {
    return news.filter(item => bookmarks.includes(item.id));
  }, [news, bookmarks]);

  const currentDateDisplay = useMemo(() => {
    const d = new Date();
    return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
  }, []);

  const handleAnalyze = async (item: NewsItem) => {
    setIsAnalyzing(true);
    setInsight({ title: item.title, content: "正在调配 AI 模型进行深度博弈分析..." });
    const result = await getDeepInsight(item.title, item.content);
    setInsight({ title: item.title, content: result || "分析失败" });
    setIsAnalyzing(false);
    
    // 自动滚动到研报区域
    setTimeout(() => {
      document.getElementById('ai-insight-hub')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    const updatedNews = await refreshDailyNews(detailLevel);
    if (updatedNews) {
      const newsWithIds = updatedNews.map((item: any, index: number) => ({
        ...item,
        id: `refreshed-${Date.now()}-${index}`
      }));
      setNews(newsWithIds);
    }
    setIsRefreshing(false);
  };

  const categories = [
    { id: 'ALL', label: '精选' },
    { id: NewsCategory.FINANCE, label: '金融' },
    { id: NewsCategory.TECH, label: '科技' },
    { id: NewsCategory.FASHION, label: '时尚' },
    { id: NewsCategory.SPORTS, label: '体育' },
    { id: NewsCategory.GAMING, label: '游戏' },
    { id: NewsCategory.GLOBAL, label: '出海' },
    { id: NewsCategory.SHANGHAI, label: '上海' },
    { id: NewsCategory.LIFESTYLE, label: '生活' },
    { id: 'BOOKMARKS', label: `收藏` },
  ];

  const getCategoryName = (cat: string) => {
    switch (cat) {
      case NewsCategory.FINANCE: return '金融风向标';
      case NewsCategory.TECH: return '科技情报';
      case NewsCategory.FASHION: return '时尚圈情报';
      case NewsCategory.SPORTS: return '网球与体育资讯';
      case NewsCategory.GAMING: return '游戏圈快讯';
      case NewsCategory.LIFESTYLE: return '生活美学';
      case NewsCategory.SHANGHAI: return '上海动态';
      case NewsCategory.GLOBAL: return '出海业务';
      case 'BOOKMARKS': return '私人收藏';
      default: return '今日要闻';
    }
  };

  const orderedNewsCategories = useMemo(() => {
    return categories
      .map(c => c.id)
      .filter(id => Object.values(NewsCategory).includes(id as NewsCategory)) as NewsCategory[];
  }, [categories]);

  return (
    <div className="min-h-screen bg-[#f1f5f9] pb-24">
      <MarketTicker data={MOCK_MARKET} />
      
      <header className="max-w-7xl mx-auto px-4 pt-6 md:pt-12 pb-6 md:pb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 md:gap-8">
          <div className="flex-1">
            <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight flex items-center">
              DAILY <span className="bg-blue-600 text-white px-1.5 md:px-2 ml-1 md:ml-2 rounded md:rounded-md shadow-lg shadow-blue-200">PULSE</span>
            </h1>
            <p className="mt-1 md:mt-2 text-slate-500 text-sm md:text-base font-medium tracking-wide">{currentDateDisplay} · 智选深度简报</p>
          </div>

          <div className="flex items-center gap-2 md:gap-4 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
             <nav className="flex bg-white/60 backdrop-blur-md p-1 rounded-xl md:rounded-2xl shadow-sm border border-white whitespace-nowrap">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as any)}
                  className={`px-3 md:px-5 py-1.5 md:py-2.5 rounded-lg md:rounded-xl text-xs md:text-sm font-bold transition-all ${
                    selectedCategory === cat.id 
                    ? 'bg-slate-900 text-white shadow-md' 
                    : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  {cat.label}
                  {cat.id === 'BOOKMARKS' && bookmarks.length > 0 && ` (${bookmarks.length})`}
                </button>
              ))}
            </nav>
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className={`p-2 md:p-3 rounded-xl md:rounded-2xl bg-white border border-gray-100 shadow-sm transition-all active:scale-90 flex-shrink-0 ${isRefreshing ? 'opacity-50' : 'hover:bg-blue-50'}`}
              title="刷新资讯"
            >
              <svg className={`w-4 h-4 md:w-5 md:h-5 text-slate-700 ${isRefreshing ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 flex flex-col gap-8 md:gap-12">
        {/* 主要资讯区域 - 调整为 lg:grid-cols-2 */}
        <div className="w-full">
          {selectedCategory === 'ALL' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-8">
              {orderedNewsCategories.map(cat => {
                const catItems = news.filter(n => n.category === cat).slice(0, 2);
                if (catItems.length === 0) return null;
                return (
                  <section 
                    key={cat} 
                    className="bg-white rounded-2xl md:rounded-[32px] border border-gray-100 p-5 md:p-8 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
                    onClick={() => setSelectedCategory(cat)}
                  >
                    <div className="flex items-center justify-between mb-4 md:mb-6">
                      <div className="flex items-center space-x-2 md:space-x-3">
                        <div className="w-1 md:w-1.5 h-4 md:h-6 bg-blue-600 rounded-full"></div>
                        <h2 className="text-lg md:text-xl font-black text-slate-900 tracking-tight">{getCategoryName(cat)}</h2>
                      </div>
                      <svg className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                    </div>
                    
                    <div className="space-y-4 md:space-y-6">
                      {catItems.map((item, idx) => (
                        <article key={item.id} className={`${idx > 0 ? 'pt-4 md:pt-6 border-t border-gray-50' : ''} group/item`}>
                          <h3 className="text-base md:text-lg font-bold text-slate-900 leading-snug group-hover/item:text-blue-600 transition-colors line-clamp-2">
                            {item.title}
                          </h3>
                          <p className="text-slate-500 mt-2 text-xs md:text-sm leading-relaxed line-clamp-2">
                            {item.summary}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <span className="text-[10px] text-slate-300 font-bold uppercase">{item.timestamp}</span>
                            <div className="flex items-center space-x-1 md:space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button 
                                  onClick={(e) => { e.stopPropagation(); toggleBookmark(item); }} 
                                  className={`p-1.5 rounded-lg transition-colors ${bookmarks.includes(item.id) ? 'text-red-500 bg-red-50' : 'text-slate-200 hover:text-red-400 hover:bg-slate-50'}`}
                                >
                                  <svg className="w-3.5 h-3.5" fill={bookmarks.includes(item.id) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                                </button>
                                <button 
                                  onClick={(e) => { e.stopPropagation(); handleAnalyze(item); }}
                                  className="text-[10px] font-black uppercase text-slate-400 hover:text-blue-600 px-1 py-1"
                                >
                                  分析
                                </button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4 md:space-y-6 animate-in fade-in duration-500 slide-in-from-bottom-4">
               <div className="flex items-center justify-between bg-white px-5 md:px-8 py-5 md:py-8 rounded-2xl md:rounded-[32px] border border-gray-100 shadow-sm">
                <div>
                  <h2 className="text-xl md:text-3xl font-black text-slate-900">{getCategoryName(selectedCategory)}</h2>
                  <p className="text-[10px] md:text-sm text-slate-400 font-bold mt-1 md:mt-2 tracking-widest uppercase">
                    追踪中 · {selectedCategory === 'BOOKMARKS' ? bookmarkedItems.length : news.filter(n => n.category === selectedCategory).length} 条情报
                  </p>
                </div>
                <button 
                  onClick={() => setSelectedCategory('ALL')} 
                  className="px-4 md:px-6 py-2 md:py-3 bg-slate-900 text-white text-[10px] md:text-sm font-bold rounded-xl md:rounded-2xl shadow-xl hover:scale-105 transition-all active:scale-95 flex-shrink-0"
                >
                  返回精选
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-8">
                {(selectedCategory === 'BOOKMARKS' ? bookmarkedItems : news.filter(n => n.category === selectedCategory)).map(item => (
                  <NewsCard 
                    key={item.id} 
                    item={item} 
                    onAnalyze={handleAnalyze} 
                    isBookmarked={bookmarks.includes(item.id)}
                    onToggleBookmark={toggleBookmark}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 底部功能性卡片区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 border-t border-slate-200 pt-12">
          {/* AI 分析面板 */}
          <div id="ai-insight-hub" className="lg:col-span-2 bg-white rounded-2xl md:rounded-[32px] p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col min-h-[300px]">
            <div className="flex items-center justify-between mb-6 border-b pb-4 border-gray-50">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-600 rounded-xl text-white shadow-lg shadow-blue-100">
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
                <h2 className="text-base md:text-lg font-black text-slate-800 tracking-tight uppercase">AI 研报枢纽</h2>
              </div>
              {insight && (
                <button onClick={() => setInsight(null)} className="p-2 hover:bg-red-50 hover:text-red-500 rounded-xl transition-colors text-slate-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              )}
            </div>
            
            <div className="flex-1 relative">
              {insight ? (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="font-bold text-slate-900 text-sm md:text-base mb-4 leading-tight border-l-4 border-blue-600 pl-4">
                    {insight.title}
                  </h3>
                  <div className="text-slate-600 text-sm md:text-base leading-relaxed whitespace-pre-wrap font-medium overflow-y-auto pr-2 custom-scroll max-h-[400px]">
                    {insight.content}
                  </div>
                  {isAnalyzing && (
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center space-y-4 rounded-3xl">
                      <div className="w-10 h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                      <span className="text-xs font-black text-blue-600 tracking-widest uppercase">模型研判中...</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-12 opacity-30 group">
                  <div className="w-12 h-12 bg-slate-100 rounded-[24px] flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                  </div>
                  <p className="text-sm font-black text-slate-900 uppercase tracking-[0.2em]">
                    点击资讯下方 <span className="text-blue-600">分析</span> 按钮查看研报
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-6 md:gap-8">
            {/* 每日单词卡片 */}
            <DailyWords />

            {/* 行情警戒卡片 */}
            <div className="bg-slate-900 rounded-2xl md:rounded-[32px] p-6 md:p-8 text-white shadow-2xl relative overflow-hidden group flex-1">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/10 blur-3xl group-hover:bg-blue-500/20 transition-all duration-700"></div>
              <h3 className="text-[10px] md:text-xs font-black mb-4 flex items-center space-x-2 text-blue-400 tracking-[0.25em] uppercase">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_12px_rgba(239,68,68,0.6)]"></span>
                <span>行情警戒</span>
              </h3>
              <p className="text-xs md:text-sm leading-relaxed text-slate-300 font-bold">
                实时追踪：离岸人民币汇率波动率上升。建议关注缩量回调机会。
              </p>
            </div>
          </div>
        </div>
      </main>

      <ChatBot />
    </div>
  );
};

export default App;
