
import { NewsPost, SiteConfig } from './types';

export const INITIAL_SITE_CONFIG: SiteConfig = {
  agencyName: "대전기업경제진흥원",
  primaryColor: "#000000",
  accentColor: "#8A2BE2",
  heroTitle: "대전 기업의 내일, 진흥원이 함께합니다",
  heroSubtitle: "글로벌 혁신 성장을 선도하는 중소기업 파트너"
};

export const INITIAL_NEWS: NewsPost[] = [
  {
    id: '1',
    title: '2024년 대전형 유망 중소기업 지원사업 공고',
    content: '혁신적인 기술력을 보유한 대전 지역 중소기업을 대상으로 판로 개척 및 자금을 지원합니다.',
    date: '2024-10-25',
    category: 'support',
    imageUrl: 'https://picsum.photos/seed/dcepa1/800/600'
  },
  {
    id: '2',
    title: '글로벌 스타트업 엑셀러레이팅 참가자 모집',
    content: '대전의 스타트업이 세계로 뻗어나갈 수 있도록 해외 네트워크를 연결해 드립니다.',
    date: '2024-10-20',
    category: 'news',
    imageUrl: 'https://picsum.photos/seed/dcepa2/800/600'
  },
  {
    id: '3',
    title: '진흥원 추석 연휴 휴무 안내',
    content: '민족 대명절 추석을 맞아 진흥원 운영이 일시 중단됨을 알려드립니다.',
    date: '2024-09-10',
    category: 'notice',
    imageUrl: 'https://picsum.photos/seed/dcepa3/800/600'
  }
];
