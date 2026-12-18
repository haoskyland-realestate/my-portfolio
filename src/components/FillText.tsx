// Tách câu thành từng từ để Motion tô màu dần theo cuộn. Không có JS thì vẫn là câu bình thường.
export default function FillText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <p data-fill className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-word>{w} </span>
      ))}
    </p>
  );
}
