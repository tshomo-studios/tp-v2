import "./globals.css";
import "./ditto.css";
import type { ReactNode } from "react";
import { SITE_ORIGIN } from "../lib/site";
import MouseFollower from "./components/mouse-follower";

export const metadata = {
  "metadataBase": new URL(SITE_ORIGIN || "http://localhost:3000"),
  "title": "Portavia",
  "description": "Portavia is a clean Framer template for showcasing creative work. Perfect for designers and creatives.",
  "robots": "max-image-preview:large",
  "alternates": {
    "canonical": "/"
  },
  "openGraph": {
    "title": "Portavia",
    "description": "Portavia is a clean Framer template for showcasing creative work. Perfect for designers and creatives.",
    "type": "website",
    "url": "/",
    "images": [
      "https://framerusercontent.com/images/E1WpqVmKDy3dfBvA5ZUr05iM.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Portavia",
    "description": "Portavia is a clean Framer template for showcasing creative work. Perfect for designers and creatives.",
    "images": [
      "https://framerusercontent.com/images/E1WpqVmKDy3dfBvA5ZUr05iM.jpg"
    ]
  },
  "icons": {
    "icon": [
      {
        "url": "/icon.png",
        "media": "(prefers-color-scheme: light)"
      },
      {
        "url": "/icon.png",
        "media": "(prefers-color-scheme: dark)"
      }
    ]
  }
};
export const viewport = {
  "width": "device-width",
  "initialScale": 1
};


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={"en"}>
      <body className="block overflow-auto text-foreground [font-family:sans-serif] text-xs font-normal not-italic leading-3.5 tracking-[normal] [word-spacing:0px] text-start normal-case whitespace-normal [word-break:normal] [overflow-wrap:normal] indent-0 [text-shadow:none] [font-variant-caps:normal] [font-feature-settings:normal] list-outside [writing-mode:horizontal-tb] [direction:ltr] bg-background" data-cid="n0">
        {children}
        <MouseFollower />
      </body>
    </html>
  );
}
