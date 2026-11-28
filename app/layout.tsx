import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./providers/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const title = "Lathaniel Pamisa | IT Support & Automation";
const description =
  "Computer Engineering graduate focused on IT support and automation. Portfolio, projects, and contact details.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: ["/images/profile.jpg"],
  },
  // Kapag naka-deploy na, ilagay ang URL dito para gumana nang tama ang link previews:
  // metadataBase: new URL("https://your-site.vercel.app"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
