import { Button } from "@/components/ui/button";
import { ArrowRight, GraduationCap, Mail, MapPin, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted py-20 md:py-28">
      <div className="container relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/40 bg-muted/50 px-4 py-1.5 text-sm font-medium text-primary mb-6">
            <Sparkles className="h-4 w-4" />
            <span>Zhang Peike · Personal Homepage</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            你好，我是 <span className="text-primary">张培科</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-4 leading-relaxed">
            一名关注机器人、嵌入式与智能系统的研究者 / 工程师。
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground mb-8">
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-primary" /> 研究方向：移动机器人 · SLAM · 实时系统
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-primary" /> 中国
            </span>
            <a
              href="mailto:your-email@example.com"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Mail className="h-4 w-4 text-primary" /> your-email@example.com
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/publications">
              <Button size="lg" className="gap-2">
                查看论文 <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/projects">
              <Button variant="outline" size="lg">
                浏览项目
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-grid-white/10 bg-[size:20px_20px] [mask-image:radial-gradient(white,transparent_70%)]" />
    </section>
  );
};

export default HeroSection;
