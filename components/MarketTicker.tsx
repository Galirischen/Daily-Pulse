
import React from 'react';
import { MarketData } from '../types';

interface Props {
  data: MarketData;
}

const MarketTicker: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white border-b sticky top-0 z-50 overflow-hidden py-1.5 md:py-2 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between space-x-4 md:space-x-8 text-[11px] md:text-sm whitespace-nowrap overflow-x-auto no-scrollbar">
        <div className="flex items-center space-x-4 md:space-x-6">
          <div className="flex items-center space-x-1.5 md:space-x-2">
            <span className="text-gray-500 font-medium">沪金:</span>
            <span className="font-bold text-amber-600">¥{data.gold.price}</span>
            <span className="text-[10px] text-red-500 font-bold">{data.gold.change}</span>
          </div>
          <div className="flex items-center space-x-1.5 md:space-x-2 border-l pl-4 md:pl-6 border-gray-200">
            <span className="text-gray-500 font-medium">USD/CNY:</span>
            <span className="font-bold text-blue-600">{data.forex.rate}</span>
            <span className={`text-[10px] font-bold ${data.forex.change.startsWith('-') ? 'text-green-500' : 'text-red-500'}`}>
              {data.forex.change}
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-4 md:space-x-6">
          {data.stocks.map((stock, idx) => (
            <div key={idx} className="flex items-center space-x-1.5 md:space-x-2 border-l pl-4 md:pl-6 border-gray-200 first:border-0 first:pl-0">
              <span className="text-gray-600 font-medium">{stock.name}:</span>
              <span className="font-mono font-bold text-slate-800">{stock.price}</span>
              <span className={`text-[10px] font-bold ${stock.change.startsWith('+') ? 'text-red-500' : 'text-green-500'}`}>
                {stock.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketTicker;
