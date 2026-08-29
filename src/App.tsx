import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Hero } from '@/sections/Hero';
import { Sobre } from '@/sections/Sobre';
import { Pilares } from '@/sections/Pilares';
import { Jornada } from '@/sections/Jornada';
import { Diferenciais } from '@/sections/Diferenciais';
import { Resultados } from '@/sections/Resultados';
import { Depoimentos } from '@/sections/Depoimentos';
import { Localizacao } from '@/sections/Localizacao';
import { Contato } from '@/sections/Contato';

/**
 * A ordem das seções é a metáfora do produto: o scroll alterna entre a fase
 * escura (ink — reparo, contemplação) e a fase clara (porcelain/sand —
 * revelação, luminosidade), espelhando o ciclo de regeneração celular.
 *
 *   Hero ▪ Sobre ▪ Diferenciais ▪ Depoimentos ▪ Contato ▪ Footer  → ink
 *   Pilares ▪ Jornada ▪ Resultados ▪ Localização                  → porcelain/sand
 */
export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-md focus:top-md focus:z-[60] focus:rounded-pill focus:bg-porcelain focus:px-md focus:py-xs focus:text-eyebrow focus:font-medium focus:uppercase focus:tracking-eyebrow focus:text-on-porcelain"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo">
        <Hero />
        <Sobre />
        <Pilares />
        <Jornada />
        <Diferenciais />
        <Resultados />
        <Depoimentos />
        <Localizacao />
        <Contato />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
