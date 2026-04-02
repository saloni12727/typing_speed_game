import "./globals.css";

export const metadata = {
  title: "Typing Speed Game",
  description: "Typing game built with Next.js and shadcn/ui",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}