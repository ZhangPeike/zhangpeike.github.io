import HeroSection from "../components/HeroSection";
import ProjectCard from "../components/ProjectCard";
import PublicationCard from "../components/PublicationCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, Lightbulb, Github, Mail, GraduationCap, BookOpen } from "lucide-react";
import { publications } from "../data/papers";

const featuredProjects = [
  {
    title: "智能温湿度监测站",
    description: "基于ESP32的温湿度监测系统，支持WiFi联网和OLED实时显示，可通过手机APP查看数据。",
    image: "https://nocode.meituan.com/photo/search?keyword=esp32,weather,station&width=400&height=225",
    tags: ["ESP32", "传感器", "物联网"],
    difficulty: "入门",
    time: "2小时",
  },
  {
    title: "机械键盘DIY套件",
    description: "从零开始组装你的专属机械键盘，支持热插拔轴体和RGB背光自定义。",
    image: "https://nocode.meituan.com/photo/search?keyword=mechanical,keyboard,diy&width=400&height=225",
    tags: ["焊接", "PCB", "外设"],
    difficulty: "中级",
    time: "4小时",
  },
  {
    title: "迷你数控雕刻机",
    description: "使用Arduino和步进电机驱动的桌面级CNC雕刻机，可加工木材、亚克力等材料。",
    image: "https://nocode.meituan.com/photo/search?keyword=cnc,machine,arduino&width=400&height=225",
    tags: ["Arduino", "步进电机", "机械"],
    difficulty: "高级",
    time: "8小时",
  },
];

const features = [
  {
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
    title: "研究",
    description: "关注移动机器人、SLAM、实时系统与嵌入式智能",
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
    title: "项目",
    description: "从开源硬件到机器人系统的实践与开源分享",
  },
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: "论文",
    description: "已发表论文与技术报告，支持在线预览与下载",
  },
];

const Index = () => {
  const latestPapers = publications.slice(0, 3);

  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center p-6">
                <div className="mb-4 p-3 rounded-full bg-primary/10">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Publications */}
      <section className="py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-primary" />
                最新论文
              </h2>
              <p className="text-muted-foreground mt-1">代表性研究论文与技术报告</p>
            </div>
            <Link to="/publications">
              <Button variant="ghost" className="gap-2">
                查看全部 <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {latestPapers.map((p) => (
              <PublicationCard key={p.id} paper={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-primary" />
                项目精选
              </h2>
              <p className="text-muted-foreground mt-1">开源硬件与机器人项目实践</p>
            </div>
            <Link to="/projects">
              <Button variant="ghost" className="gap-2">
                查看全部 <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="relative rounded-2xl bg-primary text-primary-foreground p-8 md:p-12 text-center overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">欢迎与我交流合作</h2>
              <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
                如果你对我的研究或项目感兴趣，欢迎通过邮件或 GitHub 与我联系。
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="gap-2" asChild>
                  <a href="mailto:your-email@example.com">
                    <Mail className="h-4 w-4" /> 发送邮件
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="gap-2 bg-transparent text-primary-foreground border-primary-foreground/40 hover:bg-primary-foreground/10" asChild>
                  <a href="https://github.com/ZhangPeike" target="_blank" rel="noreferrer">
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                </Button>
              </div>
            </div>
            <div className="absolute inset-0 bg-grid-white/10 bg-[size:20px_20px] [mask-image:radial-gradient(white,transparent_70%)]" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
