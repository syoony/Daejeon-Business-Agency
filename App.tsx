
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import AdminPanel from './components/AdminPanel';
import { NewsPost, SiteConfig, ViewState } from './types';
import { INITIAL_NEWS, INITIAL_SITE_CONFIG } from './constants';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewState>('home');
  const [news, setNews] = useState<NewsPost[]>(INITIAL_NEWS);
  const [config, setConfig] = useState<SiteConfig>(INITIAL_SITE_CONFIG);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView]);

  const renderContent = () => {
    switch (activeView) {
      case 'home':
        return (
          <>
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] scale-110 hover:scale-100"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop)' }}
              />
              <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
                <div className="max-w-3xl space-y-8">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#8A2BE2]/20 border border-[#8A2BE2]/30 rounded-full">
                    <span className="w-2 h-2 bg-[#8A2BE2] rounded-full animate-pulse" />
                    <span className="text-xs font-bold text-[#8A2BE2] uppercase tracking-widest">Global Daejeon Leader</span>
                  </div>
                  <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter">
                    {config.heroTitle}
                  </h1>
                  <p className="text-xl text-gray-400 font-light leading-relaxed max-w-xl">
                    {config.heroSubtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
                    <button 
                      onClick={() => setActiveView('business')}
                      className="px-10 py-5 bg-[#8A2BE2] text-white font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_30px_rgba(138,43,226,0.4)]"
                    >
                      지원사업 보기
                    </button>
                    <button 
                      onClick={() => setActiveView('intro')}
                      className="px-10 py-5 bg-white/5 border border-white/10 backdrop-blur-md text-white font-bold rounded-full hover:bg-white hover:text-black transition-all"
                    >
                      기관 소개
                    </button>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce opacity-50">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
              </div>
            </section>

            {/* Service Section */}
            <section className="py-32 bg-black">
              <div className="max-w-7xl mx-auto px-6">
                <div className="mb-20">
                  <h2 className="text-sm font-bold text-[#8A2BE2] uppercase tracking-[0.3em] mb-4">Core Services</h2>
                  <h3 className="text-4xl md:text-5xl font-black">기업 성장의 모든 단계,<br/>함께 성장합니다</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { title: '창업 지원', icon: '🚀', desc: '아이디어 발굴부터 초기 사업화까지 전주기 창업 엑셀러레이팅을 지원합니다.' },
                    { title: '수출 활로 개척', icon: '🌍', desc: '대전 기업의 우수 제품이 세계 시장으로 뻗어나갈 수 있도록 해외 마케팅을 지원합니다.' },
                    { title: '자금 및 경영컨설팅', icon: '💎', desc: '맞춤형 금융 지원과 전문가 컨설팅을 통해 지속 가능한 경영 환경을 구축합니다.' }
                  ].map((service, idx) => (
                    <div key={idx} className="group p-10 bg-white/5 border border-white/10 rounded-3xl hover:border-[#8A2BE2]/50 hover:bg-[#8A2BE2]/5 transition-all duration-500">
                      <div className="text-5xl mb-8 transform group-hover:-translate-y-2 transition-transform duration-300">{service.icon}</div>
                      <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
                      <p className="text-gray-400 leading-relaxed mb-8">{service.desc}</p>
                      <button className="text-[#8A2BE2] font-bold text-sm flex items-center space-x-2 group-hover:translate-x-2 transition-transform">
                        <span>자세히 보기</span>
                        <span>→</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* News Section */}
            <section className="py-32 bg-[#050505]">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                  <div>
                    <h2 className="text-sm font-bold text-[#8A2BE2] uppercase tracking-[0.3em] mb-4">Latest Updates</h2>
                    <h3 className="text-4xl md:text-5xl font-black">공지사항 및 뉴스</h3>
                  </div>
                  <button onClick={() => setActiveView('news')} className="text-gray-400 hover:text-white transition-colors text-sm font-bold">전체보기 +</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {news.slice(0, 3).map(post => (
                    <div key={post.id} className="group cursor-pointer">
                      <div className="aspect-[4/3] overflow-hidden rounded-2xl mb-6">
                        <img 
                          src={post.imageUrl} 
                          alt={post.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      </div>
                      <div className="space-y-3">
                        <span className="text-xs font-black text-[#8A2BE2] uppercase tracking-widest">{post.category}</span>
                        <h4 className="text-xl font-bold group-hover:text-[#8A2BE2] transition-colors line-clamp-2">{post.title}</h4>
                        <p className="text-gray-500 text-sm">{post.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-6">
              <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#8A2BE2] to-[#4B0082] rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                <h2 className="text-3xl md:text-5xl font-black mb-8 relative z-10">여러분의 비즈니스에<br/>새로운 에너지를 공급합니다</h2>
                <p className="text-white/80 mb-12 max-w-2xl mx-auto text-lg relative z-10">지금 바로 진흥원과 함께 글로벌 성공 스토리를 만들어가세요.</p>
                <button className="px-12 py-5 bg-white text-black font-black rounded-full hover:scale-105 transition-transform relative z-10">상담 신청하기</button>
              </div>
            </section>
          </>
        );
      case 'admin':
        return (
          <AdminPanel 
            posts={news} 
            config={config} 
            onUpdatePosts={setNews} 
            onUpdateConfig={setConfig} 
          />
        );
      default:
        return (
          <div className="min-h-[60vh] flex flex-col items-center justify-center p-20 text-center">
            <h1 className="text-5xl font-black mb-6 uppercase tracking-tighter">{activeView} 페이지</h1>
            <p className="text-gray-500 mb-12">현재 콘텐츠 준비 중입니다. 관리자 페이지에서 게시물을 추가해보세요.</p>
            <button 
              onClick={() => setActiveView('home')}
              className="px-8 py-3 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all"
            >
              홈으로 돌아가기
            </button>
          </div>
        );
    }
  };

  return (
    <Layout activeView={activeView} onNavigate={setActiveView} agencyName={config.agencyName}>
      {renderContent()}
    </Layout>
  );
};

export default App;
