import "./globals.css";

export const metadata = {
  title: "PDF Wizard - Conversor Profissional",
  description: "Converta imagens e textos em PDF profissionalmente.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-100 via-transparent to-transparent dark:from-sky-900/20"></div>
        {children}
      </body>
    </html>
  );
}
