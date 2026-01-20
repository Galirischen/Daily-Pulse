
import React, { useMemo } from 'react';

interface Word {
  en: string;
  cn: string;
  phonetic: string;
}

const WORD_BANK: Word[] = [
  { en: 'Resilience', cn: '韧性；恢复力', phonetic: '/rɪˈzɪliəns/' },
  { en: 'Volatility', cn: '波动性；反复无常', phonetic: '/ˌvɒləˈtɪləti/' },
  { en: 'Insight', cn: '洞察力；见解', phonetic: '/ˈɪnsaɪt/' },
  { en: 'Sustainable', cn: '可持续的', phonetic: '/səˈsteɪnəbl/' },
  { en: 'Innovation', cn: '创新；革新', phonetic: '/ˌɪnəˈveɪʃn/' },
  { en: 'Paradigm', cn: '范式；典范', phonetic: '/ˈpærədaɪm/' },
  { en: 'Momentum', cn: '动力；势头', phonetic: '/məˈmentəm/' },
  { en: 'Efficiency', cn: '效率；效能', phonetic: '/ɪˈfɪʃnsi/' },
  { en: 'Strategic', cn: '战略性的', phonetic: '/strəˈtiːdʒɪk/' },
  { en: 'Perspective', cn: '观点；远景', phonetic: '/pəˈspektɪv/' },
];

const DailyWords: React.FC = () => {
  const dailyWords = useMemo(() => {
    // 简单随机逻辑，实际应用可基于日期固定每日单词
    return [...WORD_BANK].sort(() => 0.5 - Math.random()).slice(0, 3);
  }, []);

  return (
    <div className="bg-white rounded-2xl md:rounded-[32px] p-6 md:p-8 shadow-sm border border-gray-100 group">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-100">
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <h2 className="text-base md:text-lg font-black text-slate-800 tracking-tight uppercase">每日单词 · Daily Words</h2>
      </div>

      <div className="space-y-4">
        {dailyWords.map((word, idx) => (
          <div key={idx} className="flex flex-col border-b border-gray-50 pb-3 last:border-0 last:pb-0">
            <div className="flex items-baseline space-x-2">
              <span className="text-lg font-black text-indigo-600 font-mono tracking-tight">{word.en}</span>
              <span className="text-[10px] text-slate-400 font-medium italic">{word.phonetic}</span>
            </div>
            <p className="text-sm text-slate-600 font-bold mt-1">{word.cn}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyWords;
