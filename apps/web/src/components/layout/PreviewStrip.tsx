export default function PreviewStrip() {
  return (
    <div
      role="note"
      className="fixed top-0 left-0 right-0 z-[60] flex h-7 items-center justify-center gap-2 whitespace-nowrap bg-amber-300 px-3 text-xs text-slate-900"
    >
      <span className="font-bold tracking-wide">PREVIEW DEMO</span>
      <span>Sample content and figures</span>
    </div>
  );
}
