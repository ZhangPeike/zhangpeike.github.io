import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Compass, Bot, Camera, Cpu, Map, Radio } from "lucide-react";

const interests = [
  {
    icon: <Bot className="h-6 w-6 text-primary" />,
    title: "移动机器人",
    tags: ["路径规划", "避障", "运动控制"],
    description: "研究移动机器人在未知环境中的自主导航与实时避障方法。",
  },
  {
    icon: <Camera className="h-6 w-6 text-primary" />,
    title: "SLAM 与感知",
    tags: ["视觉SLAM", "激光雷达", "多传感器融合"],
    description: "基于视觉与激光雷达的同时定位与建图，以及多传感器融合感知。",
  },
  {
    icon: <Cpu className="h-6 w-6 text-primary" />,
    title: "嵌入式与实时系统",
    tags: ["STM32", "ROS", "实时调度"],
    description: "面向机器人平台的嵌入式软件开发与实时系统设计。",
  },
];

const timeline = [
  { year: "2025", text: "示例：参与某机器人项目，负责导航模块开发与实验验证。" },
  { year: "2024", text: "示例：完成关于实时避障的研究工作并撰写论文。" },
  { year: "2023", text: "示例：开始接触开源硬件与嵌入式开发。" },
];

const Research = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Compass className="h-8 w-8 text-primary" />
            研究兴趣
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            这里汇总了我关注的研究方向与相关探索，论文详情见「论文」页面
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {interests.map((item) => (
            <Card key={item.title} className="border-border/50 hover:shadow-md transition-all">
              <CardHeader>
                <div className="mb-3 p-2.5 rounded-lg bg-primary/10 w-fit">{item.icon}</div>
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <CardDescription className="leading-relaxed">{item.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <Badge key={t} variant="secondary">{t}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Radio className="h-5 w-5 text-primary" /> 经历概览
          </h2>
          <div className="space-y-4">
            {timeline.map((t) => (
              <div key={t.year} className="flex gap-4 items-start">
                <span className="shrink-0 rounded-md bg-primary/10 text-primary px-2.5 py-1 text-sm font-semibold tabular-nums">
                  {t.year}
                </span>
                <p className="text-muted-foreground text-sm leading-relaxed pt-1">{t.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground bg-muted/40 rounded-lg p-4 border border-border/40">
            <Map className="h-4 w-4 shrink-0" />
            以上为示例内容，可替换为你的真实研究经历。
          </div>
        </div>
      </div>
    </div>
  );
};

export default Research;
