import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Download, Eye, Users, BookOpen, CalendarDays } from "lucide-react";

const PublicationCard = ({ paper, onPreview }) => {
  const hasPdf = Boolean(paper.pdfUrl);

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-md border-border/50">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <Badge variant="secondary" className="shrink-0">{paper.type}</Badge>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <CalendarDays className="h-3 w-3" /> {paper.year}
          </span>
        </div>

        <h3 className="text-lg font-semibold leading-snug mb-2 group-hover:text-primary transition-colors">
          {paper.title}
        </h3>

        <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-1">
          <Users className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{paper.authors.join(", ")}</span>
        </div>

        <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-3">
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          <span className="italic truncate">{paper.venue}</span>
        </div>

        {paper.abstract && (
          <p className="text-sm text-muted-foreground line-clamp-3 mb-4 leading-relaxed">
            {paper.abstract}
          </p>
        )}

        {paper.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {paper.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground ring-1 ring-inset ring-border/40"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2 pt-3 border-t border-border/40">
          {hasPdf ? (
            <>
              <Button size="sm" variant="outline" className="gap-1.5" onClick={() => onPreview?.(paper)}>
                <Eye className="h-4 w-4" /> 预览
              </Button>
              <a href={paper.pdfUrl} download className="ml-auto">
                <Button size="sm" variant="ghost" className="gap-1.5">
                  <Download className="h-4 w-4" /> PDF
                </Button>
              </a>
            </>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <FileText className="h-4 w-4" /> 暂无 PDF（可放入 public/papers 后登记）
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default PublicationCard;
