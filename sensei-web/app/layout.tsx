import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "Sensei — Chat with your documents",
 description: "Chat with your documents, get answers with source references, and keep your conversations in one workspace.",
 icons: { icon: [{ url: "/sensei-icon.svg", type: "image/svg+xml" }, { url: "/sensei-icon-32.png", type: "image/png", sizes: "32x32" }], apple: "/sensei-apple-icon.png" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en"><body>{children}</body></html>;
}
