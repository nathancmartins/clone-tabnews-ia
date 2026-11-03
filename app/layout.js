
import "./globals.css";

export const metadata = {
  title: "Raquel te amo <3",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
