import "./globals.css";
import { ThemeProvider } from "./providers/theme-provider";

export const metadata = {
  title: "Lathaniel Pamisa",
  description: "AI | Automation | 3D Printing Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
