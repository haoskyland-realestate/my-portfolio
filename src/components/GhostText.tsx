// Chữ nền khổng lồ chạy ngang, chỉ để trang trí.
export default function GhostText({ text, className = "" }: { text: string; className?: string }) {
  const run = Array(4).fill(text).join("  ");
  return (
    <div aria-hidden className={`ghost pointer-events-none overflow-hidden ${className}`}>
      <div className="ghost-track">
        <span className="pr-[0.3em]">{run}</span>
        <span className="pr-[0.3em]">{run}</span>
      </div>
    </div>
  );
}
