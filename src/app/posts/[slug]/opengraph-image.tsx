import { readFileSync } from "node:fs"
import { join } from "node:path"

import { ImageResponse } from "next/og"

import { getPostData } from "@/lib/posts"

const fontsDirectory = join(process.cwd(), "src/assets/fonts")

function loadFont(fileName: string) {
  return readFileSync(join(fontsDirectory, fileName))
}

const geistRegular = loadFont("geist-regular.ttf")
const geistBold = loadFont("geist-bold.ttf")
const geistMono = loadFont("geist-mono-regular.ttf")

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = "image/png"

export const alt = "readdir.dev blog post"

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostData(slug)
  const title = post?.title ?? "readdir.dev"
  const date = post?.date ?? ""
  const titleSize = title.length > 90 ? 48 : title.length > 60 ? 58 : 68

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          padding: "72px 80px",
          background: "#0a0a0a",
          color: "#fafafa",
          fontFamily: "Geist",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -140,
            width: 680,
            height: 680,
            borderRadius: 340,
            display: "flex",
            backgroundImage:
              "radial-gradient(circle, rgba(239,68,68,0.22), rgba(239,68,68,0) 70%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#141414",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div
                style={{
                  display: "flex",
                  fontSize: 34,
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                {">"}
              </div>
              <div
                style={{
                  width: 14,
                  height: 8,
                  borderRadius: 3,
                  marginTop: 12,
                  background: "#ef4444",
                }}
              />
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <div
              style={{
                display: "flex",
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: "-0.03em",
              }}
            >
              readdir.dev
            </div>
            <div style={{ display: "flex", fontSize: 17, color: "#8a8a8a" }}>
              Progress over perfection
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 28,
            maxWidth: 1000,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 56,
              height: 6,
              borderRadius: 3,
              background: "#ef4444",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: titleSize,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#a1a1aa",
              fontFamily: "Geist Mono",
            }}
          >
            {date}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 18,
            color: "#71717a",
          }}
        >
          <div style={{ display: "flex" }}>Notes on software engineering</div>
          <div style={{ display: "flex", fontFamily: "Geist Mono" }}>
            /posts/{slug}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Geist",
          data: geistRegular,
          weight: 400,
          style: "normal",
        },
        {
          name: "Geist",
          data: geistBold,
          weight: 700,
          style: "normal",
        },
        {
          name: "Geist Mono",
          data: geistMono,
          weight: 400,
          style: "normal",
        },
      ],
    }
  )
}
