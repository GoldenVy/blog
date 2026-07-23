import { motion } from 'framer-motion';
import { ExternalLink, Star, GitFork, Eye } from 'lucide-react';
import { MOCK_PROJECTS } from '@/data/projects';

const statIconMap: Record<string, React.ReactNode> = {
  Star: <Star className="h-3.5 w-3.5" />,
  Fork: <GitFork className="h-3.5 w-3.5" />,
  访问量: <Eye className="h-3.5 w-3.5" />,
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full py-12 md:py-16 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xl md:text-2xl font-bold text-foreground text-center mb-2"
        >
          个人项目
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm text-muted-foreground text-center mb-8"
        >
          一些折腾出来的小玩意儿
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {MOCK_PROJECTS.map((project, i) => (
            <motion.a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group flex flex-col p-5 bg-card rounded-xl border border-border/40 shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-xs rounded-md bg-secondary/60 text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-3 border-t border-border/40">
                {project.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground"
                  >
                    <span className="text-primary">
                      {statIconMap[stat.label] ?? <Star className="h-3.5 w-3.5" />}
                    </span>
                    <span className="font-medium text-foreground">
                      {stat.value.toLocaleString()}
                    </span>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
