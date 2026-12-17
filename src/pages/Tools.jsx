import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Wrench, Star, ExternalLink } from "lucide-react";

const tools = [
  {
    name: "数字万用表",
    description: "电子制作必备工具，用于测量电压、电流、电阻等参数。",
    image: "https://nocode.meituan.com/photo/search?keyword=digital,multimeter&width=300&height=200",
    category: "测量工具",
    rating: 4.9,
    price: "¥89起",
  },
  {
    name: "恒温电烙铁",
    description: "936系列恒温焊台，适合精密电子元器件焊接。",
    image: "https://nocode.meituan.com/photo/search?keyword=soldering,station,tool&width=300&height=200",
    category: "焊接工具",
    rating: 4.8,
    price: "¥128起",
  },
  {
    name: "3D打印机",
    description: "入门级FDM 3D打印机，适合打印外壳、支架等结构件。",
    image: "https://nocode.meituan.com/photo/search?keyword=3d,printer&width=300&height=200",
    category: "3D打印",
    rating: 4.7,
    price: "¥999起",
  },
  {
    name: "示波器",
    description: "DSO系列数字示波器，用于观测和分析电路信号波形。",
    image: "https://nocode.meituan.com/photo/search?keyword=oscilloscope,digital&width=300&height=200",
    category: "测量工具",
    rating: 4.6,
    price: "¥299起",
  },
  {
    name: "热熔胶枪",
    description: "快速固定元器件和外壳的必备工具，操作简便。",
    image: "https://nocode.meituan.com/photo/search?keyword=hot,glue,gun&width=300&height=200",
    category: "装配工具",
    rating: 4.5,
    price: "¥25起",
  },
  {
    name: "精密螺丝刀套装",
    description: "45合1精密螺丝刀套装，适合手机、笔记本等精密设备拆卸。",
    image: "https://nocode.meituan.com/photo/search?keyword=precision,screwdriver,set&width=300&height=200",
    category: "装配工具",
    rating: 4.8,
    price: "¥59起",
  },
  {
    name: "热风枪拆焊台",
    description: "用于拆焊QFN、BGA等贴片元件，温度可控风量可调。",
    image: "https://nocode.meituan.com/photo/search?keyword=hot,air,gun,rework&width=300&height=200",
    category: "焊接工具",
    rating: 4.7,
    price: "¥168起",
  },
  {
    name: "逻辑分析仪",
    description: "用于分析数字电路信号时序，调试通信协议。",
    image: "https://nocode.meituan.com/photo/search?keyword=logic,analyzer&width=300&height=200",
    category: "测量工具",
    rating: 4.4,
    price: "¥88起",
  },
];

const Tools = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Wrench className="h-8 w-8 text-primary" />
            工具推荐
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            精选硬件DIY必备工具，从入门基础到专业设备一应俱全
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool, index) => (
            <Card key={index} className="group overflow-hidden transition-all hover:shadow-lg">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={tool.image}
                  alt={tool.name}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between mb-1">
                  <Badge variant="outline" className="text-xs">
                    {tool.category}
                  </Badge>
                  <span className="flex items-center gap-1 text-xs text-yellow-500">
                    <Star className="h-3 w-3 fill-current" />
                    {tool.rating}
                  </span>
                </div>
                <CardTitle className="text-base">{tool.name}</CardTitle>
                <CardDescription className="text-xs line-clamp-2">
                  {tool.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-primary">{tool.price}</span>
                  <Button size="sm" variant="ghost" className="h-8 gap-1 text-xs">
                    查看详情 <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 p-6 rounded-xl bg-muted/50 border border-border/40">
          <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
            <Wrench className="h-5 w-5" />
            新手工具包建议
          </h2>
          <p className="text-muted-foreground mb-4">
            如果你是硬件DIY新手，建议从以下基础工具开始：数字万用表、恒温电烙铁、精密螺丝刀套装、热熔胶枪、剥线钳、镊子套装。
            这些工具足以应付大多数入门项目。
          </p>
          <div className="flex flex-wrap gap-2">
            {["万用表", "电烙铁", "螺丝刀", "热熔胶枪", "剥线钳", "镊子"].map((item) => (
              <Badge key={item} variant="secondary">
                {item}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tools;
