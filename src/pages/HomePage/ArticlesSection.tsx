import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Clock, ArrowRight } from 'lucide-react';
import { MOCK_ARTICLES, type IArticle } from '@/data/articles';

const CATEGORIES = [
  { key: 'all', label: '最新' },
  { key: 'tech', label: '技术' },
  { key: 'life', label: '生活' },
  { key: 'thinking', label: '随想' },
  { key: 'review', label: '测评' },
] as const;

const categoryLabelMap: Record<string, string> = {
  tech: '技术',
  life: '生活',
  thinking: '随想',
  review: '测评',
};

export default function ArticlesSection() {
  const [category, setCategory] = useState<string>('all');
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    if (category === 'all') return MOCK_ARTICLES;
    return MOCK_ARTICLES.filter((a) => a.category === category);
  }, [category]);

  const handleClick = (article: IArticle) => {
    navigate(`/article/${article.id}`);
  };

  return (
    <section id="articles" className="w-full py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xl md:text-2xl font-bold text-foreground text-center mb-2"
        >
          博客文章
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm text-muted-foreground text-center mb-8"
        >
          记录技术、生活与思考
        </motion.p>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setCategory(cat.key)}
              className={`px-4 py-1.5 text-sm rounded-full transition-all ${
                category === cat.key
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Article list */}
        <AnimatePresence mode="wait">
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            {filtered.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground text-sm">
                暂无文章
              </div>
            ) : (
              filtered.map((article, i) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  whileHover={{ y: -2, transition: { duration: 0.2 } }}
                  onClick={() => handleClick(article)}
                  className="group cursor-pointer p-5 md:p-6 bg-card rounded-xl border border-border/40 shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-2 py-0.5 text-xs rounded-md bg-primary/10 text-primary font-medium">
                          {categoryLabelMap[article.category]}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <CalendarDays className="h-3 w-3" />
                          {article.date}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {article.readingTime} 分钟
                        </div>
                      </div>
                      <h3 className="text-base md:text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        {article.summary}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0 mt-1.5" />
                  </div>
                </motion.article>
              ))
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
