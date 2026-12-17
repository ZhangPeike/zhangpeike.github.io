import { useEffect, useRef, useState, useCallback, useReducer } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Loader2,
  ZoomIn,
  ZoomOut,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  AlertCircle,
} from "lucide-react";

const initPdfJs = async () => {
  const pdfjs = await import("pdfjs-dist");
  // 用 `new URL(..., import.meta.url)` 让 Vite 把 worker 作为资源打包，
  // 并拿到带 base 路径的字符串 URL。
  const workerUrl = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).href;
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
  return pdfjs;
};

const isCanvasBlank = (canvas) => {
  const ctx = canvas.getContext("2d");
  const { width, height } = canvas;
  if (!width || !height) return true;
  const sample = ctx.getImageData(0, 0, Math.min(width, 8), Math.min(height, 8)).data;
  for (let i = 3; i < sample.length; i += 4) {
    if (sample[i] !== 0) return false;
  }
  return true;
};

/**
 * 上传一篇本地 PDF 并即时预览（不写入仓库，关闭后失效）。
 */
export const UploadPdfDialog = ({ open, onOpenChange }) => {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const handleFile = (f) => {
    if (!f) return;
    if (f.type !== "application/pdf" && !f.name.toLowerCase().endsWith(".pdf")) {
      setError("请选择 PDF 文件");
      return;
    }
    if (url) URL.revokeObjectURL(url);
    const objectUrl = URL.createObjectURL(f);
    setFile(f);
    setUrl(objectUrl);
    setError("");
  };

  const close = (v) => {
    onOpenChange(v);
    if (!v) {
      if (url) URL.revokeObjectURL(url);
      setFile(null);
      setUrl("");
      setError("");
    }
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="sm:max-w-5xl h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" /> 上传 PDF 预览
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-wrap items-center gap-3 pb-2 border-b border-border/40">
          <label className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground cursor-pointer hover:bg-primary/90 transition-colors">
            <FileText className="h-4 w-4" />
            {file ? "重新选择" : "选择 PDF 文件"}
            <input
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </label>
          {file && (
            <span className="text-sm text-muted-foreground truncate max-w-xs">
              {file.name}（{(file.size / 1024 / 1024).toFixed(2)} MB）
            </span>
          )}
          <span className="text-xs text-muted-foreground ml-auto">
            文件仅在当前浏览器会话中可用，关闭后失效
          </span>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-sm text-destructive py-3">
            <AlertCircle className="h-4 w-4" /> {error}
          </div>
        )}

        {!url && !error && (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground gap-3 py-16">
            <FileText className="h-14 w-14 opacity-30" />
            <p className="text-sm">选择一篇 PDF 即可在此预览</p>
            <p className="text-xs opacity-70">
              提示：长期托管的论文请放入 public/papers/ 目录
            </p>
          </div>
        )}

        {url && (
          <div className="flex-1 mt-4">
            <PdfViewer url={url} title={file?.name} embedded />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

/**
 * PDF 预览器：支持缩放、翻页、下载。
 * embedded 为 true 时在弹窗内使用（更高、更紧凑）；否则用于独立页面。
 */
export const PdfViewer = ({ url, title, embedded = false }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const pdfRef = useRef(null);
  const renderTaskRef = useRef(null);
  // 用 useReducer 管理查看器状态，避免异步 setState 被并发渲染吞掉
  const [state, dispatch] = useReducer(
    (s, a) => {
      switch (a.type) {
        case "loaded": return { ...s, loading: false, error: "", pages: a.pages };
        case "renderStart": return { ...s, loading: true, error: "" };
        case "renderDone": return { ...s, loading: false };
        case "error": return { ...s, loading: false, error: a.error };
        case "page": return { ...s, page: a.page };
        case "scale": return { ...s, scale: a.scale };
        case "rotation": return { ...s, rotation: a.rotation };
        default: return s;
      }
    },
    { loading: true, error: "", page: 1, pages: 0, scale: 1, rotation: 0 }
  );
  const { loading, error, page, pages, scale, rotation } = state;
  const [pdfjs, setPdfjs] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    initPdfJs()
      .then((m) => { if (alive) { setPdfjs(m); setReady(true); } })
      .catch((e) => console.error("pdfjs 初始化失败", e));
    return () => { alive = false; };
  }, []);

  const draw = useCallback(async () => {
    const canvas = canvasRef.current;
    const pdf = pdfRef.current;
    if (!canvas || !pdf) return;
    if (renderTaskRef.current) {
      try { await renderTaskRef.current.cancel(); } catch (e) { /* ignore */ }
      renderTaskRef.current = null;
    }
    dispatch({ type: "renderStart" });
    try {
      const dpr = window.devicePixelRatio || 1;
      const pageObj = await pdf.getPage(page);
      const viewport = pageObj.getViewport({ scale: scale * dpr });
      const ctx = canvas.getContext("2d");
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
      canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;
      const renderTask = pageObj.render({ canvasContext: ctx, viewport });
      renderTaskRef.current = renderTask;
      await renderTask.promise;
      renderTaskRef.current = null;
      if (isCanvasBlank(canvas)) {
        const retry = pageObj.render({ canvasContext: ctx, viewport });
        await retry.promise;
      }
    } catch (e) {
      // 被取消的渲染不算错误
      if (e?.name !== "RenderingCancelledException") {
        dispatch({ type: "error", error: "PDF 渲染失败，请确认文件未损坏" });
      }
    } finally {
      dispatch({ type: "renderDone", pages: pdf.numPages });
    }
  }, [page, scale]);

  // 组件卸载时取消未完成的渲染
  useEffect(() => () => {
    if (renderTaskRef.current) {
      try { renderTaskRef.current.cancel(); } catch (e) { /* ignore */ }
    }
  }, []);

  useEffect(() => {
    if (!url || !ready) return;
    let cancelled = false;
    dispatch({ type: "renderStart" });
    dispatch({ type: "page", page: 1 });
    pdfjs.getDocument({ url }).promise
      .then((pdf) => {
        if (cancelled) { pdf.destroy(); return; }
        pdfRef.current = pdf;
        dispatch({ type: "loaded", pages: pdf.numPages });
        // 文档就绪后立即渲染首页，避免依赖被动 effect 的时序
        requestAnimationFrame(() => {
          if (!cancelled) draw();
        });
      })
      .catch((e) => {
        if (!cancelled) {
          dispatch({ type: "error", error: "无法加载 PDF，请检查文件路径或链接" });
        }
      });
    return () => {
      cancelled = true;
      if (pdfRef.current) {
        pdfRef.current.destroy();
        pdfRef.current = null;
      }
    };
  }, [url, ready]);

  useEffect(() => { draw(); }, [draw]); // eslint-disable-line react-hooks/exhaustive-deps

  const changeScale = (delta) =>
    dispatch({ type: "scale", scale: Math.min(3, Math.max(0.4, +(scale + delta).toFixed(2))) });

  const btn = "inline-flex items-center justify-center rounded-md border border-border/60 bg-background hover:bg-accent h-8 w-8 disabled:opacity-40 transition-colors";

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <Button type="button" variant="outline" size="sm" className="h-8 gap-1" onClick={() => changeScale(-0.2)} disabled={scale <= 0.4}>
          <ZoomOut className="h-4 w-4" /> 缩小
        </Button>
        <span className="text-sm tabular-nums text-muted-foreground w-14 text-center">{Math.round(scale * 100)}%</span>
        <Button type="button" variant="outline" size="sm" className="h-8 gap-1" onClick={() => changeScale(0.2)} disabled={scale >= 3}>
          <ZoomIn className="h-4 w-4" /> 放大
        </Button>
        <Button type="button" variant="outline" size="sm" className="h-8 gap-1" onClick={() => dispatch({ type: "rotation", rotation: (rotation + 90) % 360 })}>
          <RotateCw className="h-4 w-4" /> 旋转
        </Button>
        <div className="ml-auto flex items-center gap-2">
          <Button type="button" variant="outline" size="icon" className={btn} onClick={() => dispatch({ type: "page", page: Math.max(1, page - 1) })} disabled={page <= 1}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm tabular-nums text-muted-foreground">
            {page} / {pages || "-"}
          </span>
          <Button type="button" variant="outline" size="icon" className={btn} onClick={() => dispatch({ type: "page", page: Math.min(pages, page + 1) })} disabled={page >= pages}>
            <ChevronRight className="h-4 w-4" />
          </Button>
          {url && (
            <a href={url} download={title || true} className="ml-2">
              <Button type="button" variant="outline" size="sm" className="h-8 gap-1">
                <Download className="h-4 w-4" /> 下载
              </Button>
            </a>
          )}
        </div>
      </div>

      <div
        ref={containerRef}
        className={`flex-1 min-h-0 overflow-auto rounded-md border border-border/50 bg-muted/40 flex justify-center p-4 ${embedded ? "" : "h-[70vh]"}`}
      >
        <div className="relative self-start">
          {!ready ? (
            <div className="flex items-center justify-center text-muted-foreground gap-2 py-16">
              <Loader2 className="h-5 w-5 animate-spin" /> 正在初始化预览组件…
            </div>
          ) : (
            <canvas ref={canvasRef} style={{ transform: `rotate(${rotation}deg)`, transformOrigin: "center top", transition: "transform .2s" }} className="shadow-sm" />
          )}
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground gap-2 bg-background/60">
              <Loader2 className="h-5 w-5 animate-spin" /> 加载 PDF 中…
            </div>
          )}
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-destructive gap-2 bg-background/80 p-6 text-center">
              <AlertCircle className="h-6 w-6" /> {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PdfViewer;
