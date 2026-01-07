
import React, { useState } from 'react';
import { NewsPost, SiteConfig } from '../types';

interface AdminPanelProps {
  posts: NewsPost[];
  config: SiteConfig;
  onUpdatePosts: (posts: NewsPost[]) => void;
  onUpdateConfig: (config: SiteConfig) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ posts, config, onUpdatePosts, onUpdateConfig }) => {
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;
    
    const newPost: NewsPost = {
      id: Date.now().toString(),
      title: newTitle,
      content: newContent,
      date: new Date().toISOString().split('T')[0],
      category: 'news',
      imageUrl: `https://picsum.photos/seed/${Date.now()}/800/600`
    };
    
    onUpdatePosts([newPost, ...posts]);
    setNewTitle('');
    setNewContent('');
  };

  const handleDeletePost = (id: string) => {
    onUpdatePosts(posts.filter(p => p.id !== id));
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-4xl font-black">관리자 대시보드</h1>
        <div className="px-4 py-1 bg-green-500/20 text-green-500 rounded text-xs font-bold">SYSTEM ACTIVE</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white/5 p-8 rounded-2xl border border-white/10">
            <h2 className="text-xl font-bold mb-6 flex items-center">
              <span className="w-2 h-2 bg-[#8A2BE2] rounded-full mr-3"></span>
              신규 소식 등록
            </h2>
            <form onSubmit={handleAddPost} className="space-y-4">
              <div>
                <label className="block text-xs uppercase text-gray-500 mb-2">제목</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 focus:border-[#8A2BE2] outline-none transition-colors"
                  placeholder="공지사항 제목을 입력하세요"
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-gray-500 mb-2">내용</label>
                <textarea 
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 focus:border-[#8A2BE2] outline-none transition-colors"
                  placeholder="상세 내용을 입력하세요"
                />
              </div>
              <button className="w-full py-4 bg-[#8A2BE2] text-white font-bold rounded-lg hover:bg-[#7a26c9] transition-colors shadow-[0_0_20px_rgba(138,43,226,0.3)]">
                콘텐츠 발행
              </button>
            </form>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold mb-6 flex items-center">
              <span className="w-2 h-2 bg-[#8A2BE2] rounded-full mr-3"></span>
              게시물 관리
            </h2>
            {posts.map(post => (
              <div key={post.id} className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-center justify-between group">
                <div>
                  <h3 className="font-medium">{post.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{post.date} | {post.category}</p>
                </div>
                <button 
                  onClick={() => handleDeletePost(post.id)}
                  className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                >
                  삭제
                </button>
              </div>
            ))}
          </section>
        </div>

        <div className="space-y-8">
          <section className="bg-[#8A2BE2]/10 p-8 rounded-2xl border border-[#8A2BE2]/20">
            <h2 className="text-lg font-bold mb-6">사이트 설정</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-xs uppercase text-gray-400 mb-2">기관명</label>
                <input 
                  type="text" 
                  value={config.agencyName}
                  onChange={(e) => onUpdateConfig({...config, agencyName: e.target.value})}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-gray-400 mb-2">헤드라인</label>
                <textarea 
                  rows={2}
                  value={config.heroTitle}
                  onChange={(e) => onUpdateConfig({...config, heroTitle: e.target.value})}
                  className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </section>
          
          <div className="bg-gradient-to-br from-[#8A2BE2] to-[#4B0082] p-8 rounded-2xl text-center">
             <h3 className="text-lg font-bold mb-2">시스템 상태</h3>
             <p className="text-white/70 text-sm mb-6">모든 서버가 정상 작동 중입니다.</p>
             <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden">
                <div className="h-full bg-white w-full animate-pulse"></div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
