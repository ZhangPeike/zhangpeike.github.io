import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import PublicationCard from "./PublicationCard";
import PdfViewer, { UploadPdfDialog } from "./PdfViewer";
import { publications, techReports } from "../data/papers";
import { Search, FileText, Upload, BookMarked, FileBadge } from "lucide-react";

const YEARS = ["全部", ...Array.from(new Set(publications.map((p) => String(p.year)))).sort((a, b) => b - a)];
const TYPES = ["全部", ...Array.from(new Set(publications.map((p) => p.type)))];

const Publications = () => {
  const [tab, setTab] = useState("papers");
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("全部");
  const [type, setType] = useState("全部");
  const [preview, setPreview] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return publications.filter((p) => {
      if (year !== "全部" && String(p.year) !== year) return false;
      if (type !== "全部" && p.type !== type) return false;
      if (!q) return true;
      const hay = [p.title, p.venue, p.authors.join(" "), p.tags?.join(" ") ?? "", p.abstract ?? ""]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [search, year, type]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
        <Tabs value={tab} onValueChange={setTab} className="w-full md:w-auto">
          <TabsList>
            <TabsTrigger value="papers" className="gap-1.5">
              <BookMarked className="h-4 w-4" /> 论文
            </TabsTrigger>
            <TabsTrigger value="reports" className="gap-1.5">
              <FileBadge className="h-4 w-4" /> 技术报告
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative flex-1 md:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={tab === "papers" ? "搜索标题 / 作者 / 关键词…" : "搜索技术报告…"}
            className="pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Button onClick={() => setUploadOpen(true)} className="gap-2 shrink-0">
          <Upload className="h-4 w-4" /> 上传 PDF 预览
        </Button>
      </div>

      {tab === "papers" && (
        <>
          <div className="flex flex-wrap gap-2">
            {YEARS.map((y) => (
              <Badge
                key={y}
                variant={year === y ? "default" : "secondary"}
                className="cursor-pointer px-3 py-1"
                onClick={() => setYear(y)}
              >
                {y === "全部" ? "全部年份" : y}
              </Badge>
            ))}
            <span className="w-px bg-border/60 mx-1 hidden sm:block" />
            {TYPES.map((t) => (
              <Badge
                key={t}
                variant={type === t ? "default" : "outline"}
                className="cursor-pointer px-3 py-1"
                onClick={() => setType(t)}
              >
                {t === "全部" ? "全部类型" : t}
              </Badge>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <FileText className="h-10 w-10 mx-auto mb-3 opacity-40" />
              <p>没有找到匹配的论文</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filtered.map((p) => (
                <PublicationCard key={p.id} paper={p} onPreview={setPreview} />
              ))}
            </div>
          )}
        </>
      )}

      {tab === "reports" && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {techReports.filter((r) => {
              const q = search.trim().toLowerCase();
              if (!q) return true;
              return [r.title, r.summary, r.tags.join(" ")].join(" ").toLowerCase().includes(q);
            }).map((r) => (
              <div key={r.id} className="rounded-lg border border-border/50 p-5 hover:shadow-md transition-all bg-card">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <span className="text-xs text-muted-foreground">{r.date}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {r.tags.map((t) => (
                      <span key={t} className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground ring-1 ring-inset ring-border/40">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2">{r.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{r.summary}</p>
                {r.pdfUrl ? (
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="gap-1.5" onClick={() => setPreview({ ...r, pdfUrl: r.pdfUrl })}>
                      预览
                    </Button>
                    <a href={r.pdfUrl} download>
                      <Button size="sm" variant="ghost" className="gap-1.5">下载</Button>
                    </a>
                  </div>
                ) : (
                  <span className="text-xs text-muted-foreground">暂无 PDF（可放入 public/papers 后登记 pdfUrl）</span>
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            技术报告持续整理中，欢迎通过页脚邮箱联系补充。
          </p>
        </>
      )}

      {/* 预览弹窗 */}
      <Dialog open={Boolean(preview)} onOpenChange={(v) => !v && setPreview(null)}>
        <DialogContent className="sm:max-w-5xl h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="pr-8 text-base leading-snug">{preview?.title}</DialogTitle>
          </DialogHeader>
          {preview && <PdfViewer url={preview.pdfUrl} title={preview.title} embedded />}
        </DialogContent>
      </Dialog>

      {/* 上传预览 */}
      <UploadPdfDialog open={uploadOpen} onOpenChange={setUploadOpen} />
    </div>
  );
};

export default Publications;
