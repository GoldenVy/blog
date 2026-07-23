import { motion } from 'framer-motion';
import { MapPin, GraduationCap } from 'lucide-react';
import { MOCK_PROFILE } from '@/data/profile';
import Image from '@/components/ui/image';

export default function HeroSection() {
  const profile = MOCK_PROFILE;

  return (
    <section id="about" className="w-full py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col md:flex-row items-center gap-8 md:gap-12"
        >
          {/* Avatar */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="relative shrink-0"
          >
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl -z-10" />
            <Image
              src={profile.avatar}
              alt={profile.name}
              className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border-4 border-card shadow-lg"
              width={144}
              height={144}
            />
          </motion.div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-3xl md:text-4xl font-bold text-foreground tracking-tight"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base md:text-lg text-muted-foreground italic"
            >
              「 {profile.bio} 」
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center md:justify-start gap-2"
            >
              {profile.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row justify-center md:justify-start gap-2 sm:gap-4 text-sm text-muted-foreground pt-2"
            >
              <div className="flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-primary" />
                <span>计算机硕士</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" />
                <span>杭州 · 自由职业</span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-sm text-muted-foreground leading-relaxed pt-2 max-w-xl"
            >
              {profile.background}
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
