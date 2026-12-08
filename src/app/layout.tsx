import type { Metadata, Viewport } from "next";
import { Unbounded, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { IconSprite } from "@/components/Icons";

const unbounded = Unbounded({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-unbounded", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-instrument", display: "swap" });

const title = "Certificado Digital em Jaguariúna e Região | Cyan";
const description =
  "Emissão e renovação de certificado digital e-CPF e e-CNPJ em Jaguariúna, Holambra, Santo Antônio de Posse, Pedreira, Campinas e região, em poucos minutos. Atendimento com hora marcada por videoconferência, na unidade ou no seu endereço.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: SITE.shortName,
    title,
    description: "e-CPF e e-CNPJ para Jaguariúna e cidades vizinhas. Atendimento presencial, por vídeo ou no seu endereço.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${unbounded.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("tema");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body>
        <IconSprite />
        {children}
      </body>
    </html>
  );
}
