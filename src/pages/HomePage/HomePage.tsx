import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from './HeroSection';
import SocialSection from './SocialSection';
import ArticlesSection from './ArticlesSection';
import ProjectsSection from './ProjectsSection';

export default function HomePage() {
  const { hash } = useLocation();

  // 处理带 hash 的页面加载，滚动到对应区块
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">
      <main className="space-y-0">
        <HeroSection />
        <SocialSection />
        <ArticlesSection />
        <ProjectsSection />
      </main>
    </div>
  );
}
