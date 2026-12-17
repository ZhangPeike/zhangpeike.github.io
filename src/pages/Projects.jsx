import ProjectCard from "../components/ProjectCard";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Cpu } from "lucide-react";
import { useState } from "react";

const allProjects = [
  {
    title: "智能温湿度监测站",
    description: "基于ESP32的温湿度监测系统，支持WiFi联网和OLED实时显示。",
    image: "https://nocode.meituan.com/photo/search?keyword=esp32,weather,station&width=400&height=225",
    tags: ["ESP32", "传感器", "物联网"],
    difficulty: "入门",
    time: "2小时",
  },
  {
    title: "机械键盘DIY套件",
    description: "从零开始组装你的专属机械键盘，支持热插拔轴体和RGB背光。",
    image: "https://nocode.meituan.com/photo/search?keyword=mechanical,keyboard,diy&width=400&height=225",
    tags: ["焊接", "PCB", "外设"],
    difficulty: "中级",
    time: "4小时",
  },
  {
    title: "迷你数控雕刻机",
    description: "使用Arduino和步进电机驱动的桌面级CNC雕刻机。",
    image: "https://nocode.meituan.com/photo/search?keyword=cnc,machine,arduino&width=400&height=225",
    tags: ["Arduino", "步进电机", "机械"],
    difficulty: "高级",
    time: "8小时",
  },
  {
    title: "智能植物浇水系统",
    description: "自动监测土壤湿度并智能浇水的系统，适合出差时使用。",
    image: "https://nocode.meituan.com/photo/search?keyword=smart,plant,watering&width=400&height=225",
    tags: ["Arduino", "水泵", "传感器"],
    difficulty: "入门",
    time: "3小时",
  },
  {
    title: "复古游戏机掌机",
    description: "基于树莓派Zero的复古游戏掌机，支持多种模拟器。",
    image: "https://nocode.meituan.com/photo/search?keyword=retro,game,handheld&width=400&height=225",
    tags: ["树莓派", "显示屏", "3D打印"],
    difficulty: "中级",
    time: "6小时",
  },
  {
    title: "无人机飞控系统",
    description: "开源四轴飞行器飞控，基于STM32和MPU6050。",
    image: "https://nocode.meituan.com/photo/search?keyword=drone,flight,controller&width=400&height=225",
    tags: ["STM32", "电机控制", "算法"],
    difficulty: "高级",
    time: "20小时",
  },
];

const categories = ["全部", "ESP32", "Arduino", "树莓派", "传感器", "3D打印"];

const Projects = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("全部");

  const filtered = allProjects.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "全部" || p.tags.includes(activeCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Cpu className="h-8 w-8 text-primary" />
            项目展示
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            浏览社区成员分享的硬件DIY项目，找到你的下一个创作灵感
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="搜索项目..."
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <Badge
              key={cat}
              variant={activeCategory === cat ? "default" : "secondary"}
              className="cursor-pointer px-3 py-1"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <Cpu className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg">没有找到匹配的项目</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
