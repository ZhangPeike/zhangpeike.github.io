import TutorialCard from "../components/TutorialCard";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, BookOpen } from "lucide-react";
import { useState } from "react";

const allTutorials = [
  {
    title: "Arduino入门完全指南",
    description: "从零开始学习Arduino编程，掌握基础电路知识和常用传感器使用方法。",
    image: "https://nocode.meituan.com/photo/search?keyword=arduino,breadboard&width=400&height=225",
    category: "基础教程",
    readTime: "15分钟",
    views: "3.2k",
  },
  {
    title: "3D打印模型设计基础",
    description: "使用Fusion 360设计适合3D打印的模型，学习切片软件设置。",
    image: "https://nocode.meituan.com/photo/search?keyword=3d,printing,model&width=400&height=225",
    category: "3D打印",
    readTime: "20分钟",
    views: "2.1k",
  },
  {
    title: "树莓派智能家居中枢",
    description: "将树莓派配置为Home Assistant服务器，统一控制家中设备。",
    image: "https://nocode.meituan.com/photo/search?keyword=raspberry,pi,smart,home&width=400&height=225",
    category: "物联网",
    readTime: "30分钟",
    views: "4.5k",
  },
  {
    title: "PCB电路板设计入门",
    description: "使用KiCad设计你的第一块PCB电路板，从原理图到打样。",
    image: "https://nocode.meituan.com/photo/search?keyword=pcb,circuit,design&width=400&height=225",
    category: "电路设计",
    readTime: "25分钟",
    views: "1.8k",
  },
  {
    title: "ESP32-CAM视频监控系统",
    description: "使用ESP32-CAM模组搭建低成本WiFi摄像头，支持远程查看。",
    image: "https://nocode.meituan.com/photo/search?keyword=esp32,camera,module&width=400&height=225",
    category: "物联网",
    readTime: "18分钟",
    views: "2.9k",
  },
  {
    title: "焊接技巧与元器件识别",
    description: "电子制作必备技能：正确焊接方法和常见元器件识别指南。",
    image: "https://nocode.meituan.com/photo/search?keyword=soldering,iron,electronics&width=400&height=225",
    category: "基础教程",
    readTime: "12分钟",
    views: "5.1k",
  },
];

const categories = ["全部", "基础教程", "物联网", "3D打印", "电路设计"];

const Tutorials = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("全部");

  const filtered = allTutorials.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "全部" || t.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <BookOpen className="h-8 w-8 text-primary" />
            教程文档
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            系统化的硬件DIY教程，帮助你从新手成长为高手
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="搜索教程..."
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
          {filtered.map((tutorial, index) => (
            <TutorialCard key={index} {...tutorial} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg">没有找到匹配的教程</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tutorials;
