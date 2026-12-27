import { BaseImage } from "@/components/reusable-components/images/BaseImage";
import type { TProblemReport } from "../problem-reports.types";

type TReportPictureProps = { report: TProblemReport };

export function ReportPicture(props: TReportPictureProps) {
  const { report } = props;
  return (
    <div className="flex flex-col gap-2">
      <BaseImage
        src={report.screenshotUrl}
        alt={
          report.screenshotUrl ? `Screenshot of ${report.pagePath}` : "Drawing of a browser page"
        }
        sizes="(min-width: 1024px) 600px, 100vw"
        className="aspect-4/3 rounded-md bg-surface-soft sm:aspect-video"
        imageClassName="object-contain"
        fallback={<PageDrawing path={report.pagePath} />}
      />
      {report.screenshotUrl ? (
        <a
          href={report.screenshotUrl}
          target="_blank"
          rel="noreferrer"
          className="text-body-sm text-primary-text underline"
        >
          Open full screenshot
        </a>
      ) : (
        <p className="text-caption-sm text-muted">This is a drawing, not their screen.</p>
      )}
    </div>
  );
}

function PageDrawing(props: { path: string }) {
  const { path } = props;
  return (
    <div className="flex size-full items-center justify-center p-5 sm:p-8">
      <div className="flex h-full w-full flex-col overflow-hidden rounded-md bg-canvas shadow-card">
        <div className="flex items-center gap-2 border-b border-hairline-soft p-2">
          <span className="size-2 rounded-full bg-primary" />
          <span className="size-2 rounded-full bg-hairline" />
          <span className="size-2 rounded-full bg-hairline" />
          <span className="truncate rounded-sm bg-surface-soft px-3 py-1 text-caption-sm text-muted">
            {path}
          </span>
        </div>
        <div className="flex min-h-0 flex-1 gap-3 p-3">
          <div className="hidden w-1/4 flex-col gap-2 sm:flex">
            <span className="h-3 rounded-sm bg-primary-soft" />
            <span className="h-3 rounded-sm bg-surface-strong" />
            <span className="h-3 rounded-sm bg-surface-strong" />
            <span className="h-3 rounded-sm bg-surface-strong" />
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <span className="h-4 w-1/2 rounded-sm bg-hairline" />
            <span className="min-h-10 flex-1 rounded-sm bg-primary-soft" />
            <div className="grid grid-cols-3 gap-2">
              <span className="h-8 rounded-sm bg-surface-soft" />
              <span className="h-8 rounded-sm bg-surface-soft" />
              <span className="h-8 rounded-sm bg-surface-soft" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
