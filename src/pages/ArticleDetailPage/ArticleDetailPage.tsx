import { useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CalendarDays, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MOCK_ARTICLES } from '@/data/articles';

const categoryLabelMap: Record<string, string> = {
  tech: '技术',
  life: '生活',
  thinking: '随想',
  review: '测评',
};

export default function ArticleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { article, prevArticle, nextArticle } = useMemo(() => {
    const idx = MOCK_ARTICLES.findIndex((a) => a.id === id);
    return {
      article: idx >= 0 ? MOCK_ARTICLES[idx] : null,
      prevArticle: idx > 0 ? MOCK_ARTICLES[idx - 1] : null,
      nextArticle: idx >= 0 && idx < MOCK_ARTICLES.length - 1 ? MOCK_ARTICLES[idx + 1] : null,
    };
  }, [id]);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">文章不存在</h1>
        <p className="text-muted-foreground mb-6">找不到这篇文章，可能已被删除或链接有误</p>
        <Button onClick={() => navigate('/')}>返回首页</Button>
      </div>
    );
  }

  // 简单的 markdown-like 渲染：按段落分割，## 开头的作为小标题
  const renderContent = (content: string) => {
    const lines = content.split('\n').filter((l) => l.trim() !== '');
    return lines.map((line, i) => {
      if (line.startsWith('## ')) {
        return (
          <h2 key={i} className="text-lg font-semibold text-foreground mt-6 mb-3">
            {line.slice(3)}
          </h2>
        );
      }
      return (
        <p key={i} className="text-foreground/90 leading-relaxed mb-4">
          {line}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6"
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/#articles')}
            className="text-muted-foreground hover:text-foreground -ml-2"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            返回文章列表
          </Button>
        </motion.div>

        {/* Article header */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <header className="mb-8 pb-6 border-b border-border/40">
            <Badge variant="secondary" className="mb-3">
              {categoryLabelMap[article.category]}
            </Badge>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4 leading-tight">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" />
                {article.date}
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                约 {article.readingTime} 分钟阅读
              </div>
            </div>
          </header>

          {/* Article content */}
          <div className="prose prose-sm max-w-none dark:prose-invert">
            {renderContent(article.content)}
          </div>
        </motion.article>

        {/* Prev / Next navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 pt-6 border-t border-border/40 grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {prevArticle ? (
            <Link
              to={`/article/${prevArticle.id}`}
              className="group p-4 bg-card rounded-xl border border-border/40 hover:border-primary/30 hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                <ChevronLeft className="h-3 w-3" />
                上一篇
              </div>
              <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
                {prevArticle.title}
              </div>
            </Link>
          ) : (
            <div />
          )}
          {nextArticle ? (
            <Link
              to={`/article/${nextArticle.id}`}
              className="group p-4 bg-card rounded-xl border border-border/40 hover:border-primary/30 hover:shadow-sm transition-all text-right"
            >
              <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground mb-1">
                下一篇
                <ChevronRight className="h-3 w-3" />
              </div>
              <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
                {nextArticle.title}
              </div>
            </Link>
          ) : (
            <div />
          )}
        </motion.div>
      </main>
    </div>
  );
}
