import { Home, Compass, Cpu, FileText, Wrench, Sigma } from "lucide-react";
import Index from "./pages/Index.jsx";
import Research from "./pages/Research.jsx";
import Projects from "./pages/Projects.jsx";
import Publications from "./pages/Publications.jsx";
import Mechanics from "./pages/Mechanics.jsx";
import Tools from "./pages/Tools.jsx";

export const navItems = [
  {
    title: "首页",
    to: "/",
    icon: <Home className="h-4 w-4" />,
    page: <Index />,
  },
  {
    title: "研究",
    to: "/research",
    icon: <Compass className="h-4 w-4" />,
    page: <Research />,
  },
  {
    title: "项目",
    to: "/projects",
    icon: <Cpu className="h-4 w-4" />,
    page: <Projects />,
  },
  {
    title: "论文",
    to: "/publications",
    icon: <FileText className="h-4 w-4" />,
    page: <Publications />,
  },
  {
    title: "力学",
    to: "/mechanics",
    icon: <Sigma className="h-4 w-4" />,
    page: <Mechanics />,
  },
  {
    title: "工具",
    to: "/tools",
    icon: <Wrench className="h-4 w-4" />,
    page: <Tools />,
  },
];
