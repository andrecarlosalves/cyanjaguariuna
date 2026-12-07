import Header from "@/components/Header";
import Wizard from "@/components/Wizard";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Effects from "@/components/Effects";
import { Hero, Certificates, ServiceArea, HowItWorks, Support, About } from "@/components/Sections";
import { SITE, CITY_NAMES } from "@/lib/site";
import { getHours, toSchema } from "@/lib/hours";

// A página é refeita no máximo a cada 6 horas para buscar o horário atualizado no Google
export const revalidate = 21600;

export default async function Home() {
  const { week } = await getHours();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE.name,
    description:
      "Emissão e renovação de certificados digitais e-CPF e e-CNPJ (A1, A3 e em nuvem) em Jaguariúna e cidades vizinhas.",
    url: SITE.url,
    logo: `${SITE.url}/logo.webp`,
    telephone: "+55-19-97401-2771",
    foundingDate: SITE.founded,
    slogan: SITE.slogan,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: "BR",
    },
    areaServed: CITY_NAMES.map((name) => ({ "@type": "City", name })),
    openingHoursSpecification: toSchema(week),
    hasMap: SITE.googleProfile,
    sameAs: [SITE.instagram, SITE.facebook],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="conteudo">
        <Hero />
        <Certificates />
        <ServiceArea />
        <HowItWorks />
        <Support />
        <Wizard />
        <About />
        <Contact week={week} />
      </main>
      <Footer />
      <Effects />
    </>
  );
}
