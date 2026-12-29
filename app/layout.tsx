import "./globals.css";
import { ThemeProvider } from "next-themes";
export const metadata = { title: "Mehdi Bentaleb | Full-Stack Developer", description: "Portfolio of Mehdi Bentaleb, a full-stack developer in Tangier." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body><ThemeProvider attribute="class" defaultTheme="system">{children}</ThemeProvider></body>
    </html>
  );
}
