import { ImageResponse } from "next/og";

// Brand mark: white chat bubble with a deep-violet "R" on the
// product's primary violet. Square at every size so it reads as an
// app icon and a favicon; Next.js renders it at build time and
// injects <link rel="icon"> into <head>.

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#4c1d95",
          borderRadius: 6,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 22,
            height: 19,
            background: "#ffffff",
            borderRadius: 5,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 4,
              bottom: -3,
              width: 7,
              height: 7,
              background: "#ffffff",
              transform: "rotate(45deg)",
              borderRadius: 1,
            }}
          />
          <span
            style={{
              color: "#4c1d95",
              fontSize: 13,
              fontWeight: 800,
              lineHeight: 1,
              marginTop: -1,
            }}
          >
            R
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
