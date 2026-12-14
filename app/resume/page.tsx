
import Link from "next/link";
import { ArrowLeft, Download, FileText } from "lucide-react";

export const metadata = {
  title: "Resume | Prashanth Kumar",
  description: "View and download Prashanth Kumar's professional resume.",
};

export default function ResumePage() {
  const resumePath = "/resume.pdf";

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to Portfolio
          </Link>

          <div className="flex items-center gap-2">
            <FileText size={18} className="text-blue-400" />
            <span className="hidden text-sm font-medium sm:block">
              My Resume
            </span>
          </div>

          <a
            href={resumePath}
            download="Prashanth_Kumar_Resume.pdf"
            className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-gray-200"
          >
            <Download size={16} />
            <span>Download</span>
          </a>
        </div>
      </header>

      {/* Resume Section */}
      <section className="mx-auto max-w-7xl px-3 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            My Resume
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Data Science Professional | Machine Learning Engineer | AI Engineer
          </p>
        </div>

        {/* PDF Viewer */}
        <div className="overflow-hidden rounded-xl border border-white/10 bg-white shadow-2xl">
          <iframe
            src={`${resumePath}#toolbar=1&navpanes=0&scrollbar=1&view=FitH`}
            title="Prashanth Kumar Resume"
            className="h-[80vh] min-h-[650px] w-full sm:h-[1100px]"
            style={{ border: "none" }}
          />
        </div>

        {/* Bottom Download */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3">
          <p className="text-sm text-gray-400">
            Want to keep a copy of my resume?
          </p>

          <a
            href={resumePath}
            download="Prashanth_Kumar_Resume.pdf"
            className="flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-medium transition hover:border-white hover:bg-white hover:text-black"
          >
            <Download size={17} />
            Download My Resume
          </a>
        </div>
      </section>
    </main>
  );
}
