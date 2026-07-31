import type { Metadata } from "next";
import { headers } from "next/headers";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  const protocol = headerList.get("x-forwarded-proto") ?? "https";
  const metadataBase = new URL(host ? `${protocol}://${host}` : "http://localhost:3000");

  return {
    metadataBase,
    title: "Free AI Marketing Consultation | Web Om Prakash",
    description:
      "Book a free one-to-one AI marketing consultation and receive a customized marketing plan designed for your business.",
    keywords: [
      "AI marketing consultation",
      "digital marketing plan",
      "lead generation",
      "small business marketing",
    ],
    openGraph: {
      type: "website",
      title: "Get a Customized AI Marketing Plan",
      description:
        "Book a free one-to-one consultation for a customized digital marketing plan.",
      siteName: "Web Om Prakash",
      images: [{ url: "/og.png", width: 1672, height: 941, alt: "Web Om Prakash AI marketing consultation" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Get a Customized AI Marketing Plan",
      description: "Book your free one-to-one AI marketing consultation.",
      images: ["/og.png"],
    },
    robots: { index: true, follow: true },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} antialiased`}>{children}</body>
    </html>
  );
}
