import { Link } from "react-router-dom";
import { Github, Mail, Twitter, Rss, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg mb-3">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground text-sm">张</span>
              <span>张培可</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              关注移动机器人、SLAM、实时系统与嵌入式智能的个人主页。
            </p>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-3">
              <MapPin className="h-4 w-4 text-primary" /> 中国
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">快速链接</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary transition-colors">首页</Link></li>
              <li><Link to="/research" className="hover:text-primary transition-colors">研究兴趣</Link></li>
              <li><Link to="/projects" className="hover:text-primary transition-colors">项目</Link></li>
              <li><Link to="/publications" className="hover:text-primary transition-colors">论文与技术报告</Link></li>
              <li><Link to="/tools" className="hover:text-primary transition-colors">工具推荐</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">联系方式</h3>
            <div className="flex gap-4">
              <a href="https://github.com/ZhangPeike" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="mailto:your-email@example.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Rss className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground mt-3">your-email@example.com</p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} 张培可 · 保留所有权利 · Powered by React & Vite</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
