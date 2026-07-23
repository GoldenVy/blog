import { Mail } from 'lucide-react';
import { MOCK_PROFILE } from '@/data/profile';
import { UniversalLink } from '@lark-apaas/client-toolkit-lite';

export default function Footer() {
  return (
    <footer id="contact" className="w-full border-t border-border/40 bg-card/30">
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-12">
        <div className="text-center space-y-4">
          <h3 className="text-lg font-semibold text-foreground">联系我</h3>
          <p className="text-sm text-muted-foreground">
            如果你有任何想法、合作或只是想打个招呼，欢迎随时联系
          </p>
          <UniversalLink
            to="mailto:hello@linqingchen.dev"
            className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
          >
            <Mail className="h-4 w-4" />
            hello@linqingchen.dev
          </UniversalLink>
        </div>

        <div className="mt-10 pt-6 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} {MOCK_PROFILE.name}. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <span>Made with ❤️ & React</span>
            <span>CC BY-NC-SA 4.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
