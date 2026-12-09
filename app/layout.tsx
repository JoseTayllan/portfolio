import type { Metadata } from "next";
import "./styles.css";
import "./refinements.css";

export const metadata: Metadata = {
  title: "José Tayllan | Desenvolvimento de software e backend",
  description: "Projetos de José Tayllan em desenvolvimento backend, APIs, integração de dados e automação.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
