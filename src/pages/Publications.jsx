import Publications from "../components/Publications";
import { FileText } from "lucide-react";

const Page = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <FileText className="h-8 w-8 text-primary" />
            论文与技术报告
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            已发表的学术论文与内部技术报告，支持在线预览与下载
          </p>
        </div>
        <Publications />
      </div>
    </div>
  );
};

export default Page;
