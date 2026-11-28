import { Download, Eye, FileCheck2 } from "lucide-react";
import { RESUME_DOWNLOAD_URL, RESUME_FILENAME, RESUME_VIEW_URL } from "../data/portfolioData";

export default function ResumeSection() {
  return (
    <section
      id="resume"
      className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14"
    >
      <div className="glass-surface rounded-3xl p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
            <FileCheck2 className="w-4 h-4" aria-hidden="true" />
            <span>Curriculum Vitae · Interactive PDF</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Approved One-Page Resume with Live Project Links
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            ATS-friendly selectable PDF preserving verified academic coursework, technical skills, and clickable links from each project title directly to its live demonstration or research case study.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={RESUME_VIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass py-2.5 px-5 text-sm"
          >
            <Eye className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            <span>View Resume</span>
          </a>

          <a
            href={RESUME_DOWNLOAD_URL}
            download={RESUME_FILENAME}
            className="btn-primary py-2.5 px-5 text-sm"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </section>
  );
}
