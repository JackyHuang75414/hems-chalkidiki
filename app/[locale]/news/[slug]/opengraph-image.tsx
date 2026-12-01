import { ImageResponse } from "next/og";
import { getPages } from "@/lib/i18n/pages";
import { isLocale } from "@/lib/i18n/config";
import { getPost } from "@/lib/news";

export const alt = "HEMS Chalkidiki project update";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function NewsOpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const safeLocale = isLocale(locale) ? locale : "en";
  const post = getPost(slug);
  const labels = getPages(safeLocale).news;
  const title = post?.title[safeLocale] ?? labels.eyebrow;
  const description = post?.excerpt[safeLocale] ?? labels.intro;
  const category = post ? labels.categories[post.category] : labels.eyebrow;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#eef4fa",
          color: "#06263f",
          padding: "64px 72px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: "27px", fontWeight: 700 }}>
            HEMS Chalkidiki
          </div>
          <div
            style={{
              display: "flex",
              color: "#0b5ca8",
              fontSize: "17px",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            {category}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              maxWidth: "1040px",
              fontFamily: "Georgia, serif",
              fontSize: title.length > 58 ? "52px" : "62px",
              lineHeight: 1.08,
              letterSpacing: "-1.5px",
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: "970px",
              color: "#4f6479",
              fontSize: "23px",
              lineHeight: 1.4,
            }}
          >
            {description}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #c6d5e2",
            paddingTop: "24px",
            color: "#4f6479",
            fontSize: "18px",
          }}
        >
          <span>{post?.date ?? "Project updates"}</span>
          <span>hems-chalkidiki.org</span>
        </div>
      </div>
    ),
    size,
  );
}
