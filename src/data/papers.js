// 论文与技术报告数据。
// PDF 文件统一放在 public/papers/ 目录下，把文件放进去后，
// 在下面的列表里登记对应条目即可（title / authors / venue / year 等）。
// 若暂时没有 PDF，只填写元信息、不写 pdfUrl，前端会显示「暂无 PDF」。

export const publications = [
  {
    id: "paper-1",
    title: "示例论文：面向移动机器人的实时避障方法研究",
    authors: ["张培科", "李某某", "王某某"],
    venue: "某国际会议 / 期刊",
    year: 2025,
    type: "期刊论文",
    tags: ["移动机器人", "路径规划", "实时系统"],
    abstract:
      "这是一条示例摘要，用于演示排版效果。请把它替换成你论文的真实摘要：说明研究动机、采用的方法、实验设置与主要结论。建议控制在 150–250 字之间。",
    pdfUrl: "/papers/example.pdf",
  },
  {
    id: "paper-2",
    title: "示例论文：基于视觉的 SLAM 系统综述",
    authors: ["张培科"],
    venue: "某学术会议",
    year: 2024,
    type: "会议论文",
    tags: ["SLAM", "计算机视觉", "机器人"],
    abstract:
      "示例摘要：综述类论文可在此概括研究领域现状、关键方法与未来方向。",
  },
  {
    id: "paper-3",
    title: "示例技术报告：嵌入式平台部署实践",
    authors: ["张培科", "合作者"],
    venue: "技术报告",
    year: 2024,
    type: "技术报告",
    tags: ["嵌入式", "部署"],
    abstract: "示例摘要：技术报告可在此描述实现细节、实验结果与工程经验。",
  },
];

// 技术报告页面展示的内容（不依赖 PDF 也可单独存在）。
export const techReports = [
  {
    id: "report-1",
    title: "机器人操作系统（ROS）环境搭建实践",
    date: "2024-06",
    summary: "记录在 Ubuntu 上从源码编译 ROS、配置工作空间、排查依赖冲突的完整过程与踩坑总结。",
    tags: ["ROS", "Ubuntu", "Linux"],
    pdfUrl: "",
  },
  {
    id: "report-2",
    title: "基于 STM32 的电机驱动开发笔记",
    date: "2024-03",
    summary: "定时器 PWM 输出、编码器反馈、PID 调参的实验记录与代码结构说明。",
    tags: ["STM32", "电机控制", "PID"],
    pdfUrl: "",
  },
];
