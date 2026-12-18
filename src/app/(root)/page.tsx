import { asset } from "@/content/site";

// "/" → /vi. Dùng meta refresh vì GitHub Pages là host tĩnh, không có proxy/redirect phía máy chủ.
export default function Root() {
  const to = asset("/vi/");
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <meta name="robots" content="noindex" />
      <link rel="canonical" href={to} />
      <p style={{ padding: 24 }}><a href={to}>Hào Sky — Creative Portfolio</a></p>
    </>
  );
}
