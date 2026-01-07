
import React from 'react';
import { ViewState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewState;
  onNavigate: (view: ViewState) => void;
  agencyName: string;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onNavigate, agencyName }) => {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white selection:bg-purple-600">
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="w-10 h-10 bg-[#8A2BE2] rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform">
              <span className="font-bold text-lg">D</span>
            </div>
            <h1 className="text-xl font-black tracking-tight uppercase">
              {agencyName}
            </h1>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            {[
              { id: 'home', label: '홈' },
              { id: 'intro', label: '기관소개' },
              { id: 'business', label: '지원사업' },
              { id: 'news', label: '공지사항' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as ViewState)}
                className={`text-sm font-medium transition-colors hover:text-[#8A2BE2] ${
                  activeView === item.id ? 'text-[#8A2BE2]' : 'text-gray-400'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => onNavigate('admin')}
              className="px-5 py-2 rounded-full border border-white/20 text-xs hover:bg-white hover:text-black transition-all"
            >
              ADMIN
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-[#050505] border-t border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-black mb-6 text-white/90">{agencyName}</h2>
            <p className="text-gray-500 max-w-sm mb-8">
              대전광역시의 기업 경쟁력을 강화하고 지역 경제의 선순환 구조를 구축하는 최고의 경제 진흥 파트너입니다.
            </p>
            <div className="flex space-x-4">
              {['Facebook', 'Twitter', 'Instagram', 'Youtube'].map(sns => (
                <a key={sns} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-xs hover:bg-[#8A2BE2] hover:border-transparent transition-all">
                  {sns[0]}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#8A2BE2] mb-6">Contact</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>대전광역시 유성구 가정로 000</li>
              <li>Tel: 042-123-4567</li>
              <li>Email: info@dcepa.or.kr</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#8A2BE2] mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>개인정보처리방침</li>
              <li>이메일무단수집거부</li>
              <li>찾아오시는 길</li>
              <li>사이트맵</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center text-xs text-gray-600">
          © 2024 Daejeon Corporate Economic Promotion Agency. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
