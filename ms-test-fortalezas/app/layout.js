import "./globals.css";

export const metadata = {
  title: "María Salinas · Test de fortalezas",
  description: "Test de fortalezas del equipo María Salinas",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
