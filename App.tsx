import React, { useState } from 'react';
import HeroSection from './components/HeroSection';
import ToolCard from './components/ToolCard';
import { MOCK_TOOLS } from './data/mockTools';
import { ToolCategory } from './types';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | '全部'>('全部');

  const filteredTools = selectedCategory === '全部' 
    ? MOCK_TOOLS 
    : MOCK_TOOLS.filter(t => t.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-2xl font-black text-indigo-900">MyNAO</span>
              <span className="ml-2 px-2 py-0.5 rounded text-xs bg-indigo-100 text-indigo-700 font-bold">测试版</span>
            </div>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-slate-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">首页</a>
              <a href="#" className="text-slate-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">关于</a>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full text-sm font-bold transition-all shadow-lg shadow-indigo-200">
                登录
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section (AI Generated) */}
      <HeroSection />

      {/* Main Content */}
      <main className="flex-grow bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
               <h2 className="text-3xl font-bold text-slate-800">工具箱</h2>
               <p className="text-slate-500 mt-1">爱琳世界的必备实用工具。</p>
            </div>
           
            {/* Category Filter */}
            <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 scrollbar-hide">
              <button
                onClick={() => setSelectedCategory('全部')}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === '全部' 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                全部
              </button>
              {Object.values(ToolCategory).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    selectedCategory === cat 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Tools Grid - Simulating Infinite Flow */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
            {/* Duplicating array to simulate more content for the demo */}
            {filteredTools.map((tool) => (
              <ToolCard key={`${tool.id}-dup`} tool={{...tool, id: `${tool.id}-dup`}} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <button className="px-8 py-3 bg-white border border-slate-200 hover:border-indigo-300 text-slate-600 hover:text-indigo-600 font-medium rounded-xl shadow-sm hover:shadow-md transition-all">
              加载更多
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                    <h3 className="text-xl font-black text-indigo-900 mb-4">MyNAO</h3>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                        一个由社区驱动的项目，致力于为洛奇玩家提供最好的工具和资源。
                    </p>
                </div>
                <div>
                    <h4 className="font-bold text-slate-800 mb-4">链接</h4>
                    <ul className="space-y-2 text-sm text-slate-500">
                        <li><a href="#" className="hover:text-indigo-600">Discord 社区</a></li>
                        <li><a href="#" className="hover:text-indigo-600">Github 仓库</a></li>
                        <li><a href="#" className="hover:text-indigo-600">支持我们</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-slate-800 mb-4">法律信息</h4>
                    <ul className="space-y-2 text-sm text-slate-500">
                        <li><a href="#" className="hover:text-indigo-600">隐私政策</a></li>
                        <li><a href="#" className="hover:text-indigo-600">服务条款</a></li>
                    </ul>
                </div>
            </div>
            <div className="mt-12 pt-8 border-t border-slate-100 text-center text-sm text-slate-400">
                &copy; {new Date().getFullYear()} MyNAO. 洛奇 (Mabinogi) 是 Nexon 的注册商标。
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;