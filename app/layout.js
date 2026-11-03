import "./globals.css";

export const metadata = {
  title: "Adivinha quem é?",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
