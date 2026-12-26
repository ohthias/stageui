import Link from "next/link";
import { ButtonLink, Code, Flower, Marquee, Mascot, Section, Sparkle } from "@robostage/stageui";
import { GROUPS, TOTAL, countOf } from "../catalog/names";
import { Applications } from "../site/Applications";
import { CopyCode } from "../site/CopyCode";
import { CoverLab } from "../site/CoverLab";
import { EdgeLab } from "../site/EdgeLab";
import { Hero } from "../site/Hero";
import { INSTALL, REPO } from "../site/links";
import { MotionLab } from "../site/MotionLab";
import { SiteFooter } from "../site/SiteFooter";
import { TagLab } from "../site/TagLab";
import { TextureLab } from "../site/TextureLab";
import { ThemeSplit } from "../site/ThemeSplit";
import { TopBar } from "../site/TopBar";

const CSS = `@import "tailwindcss";
@import "@robostage/stageui/styles.css";

@plugin "daisyui" {
  themes: "lightScheme" --default, "darkScheme";
}`;
const USE = `import { Button } from "@robostage/stageui";

export default function Page() {
  return <Button>Funcionou!</Button>;
}`;

export default function Page() {
  return (
    <>
      <TopBar />
      <main id="conteudo">
        <Hero total={TOTAL} />

        <Section id="codigo" edgeTop="torn" innerClassName="pb-24 pt-20 sm:pt-28">
          <div className="mx-auto max-w-6xl"><TagLab /></div>
        </Section>

        <Marquee className="relative z-20 -ml-[2%] w-[104%] py-4" tone="secondary" tilt={-1} items={["Papel", "Recorte", "Sombra dura", "Fita", "Grão", "Sticker"]} />

        <Section id="texturas" tone="muted" innerClassName="pb-36 pt-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="stage-display mb-4 max-w-4xl text-4xl sm:text-6xl">Textura que você quase sente no dedo.</h2>
            <p className="mb-10 max-w-xl text-lg leading-8 text-base-content/75">Quatro papéis que funcionam sobre qualquer cor, no claro e no escuro.</p>
            <TextureLab />
          </div>
        </Section>

        <EdgeLab />

        <Section id="aplicacoes" innerClassName="pb-28 pt-36">
          <div className="mx-auto max-w-6xl"><Applications /></div>
        </Section>

        <Section id="animacoes" tone="secondary" texture="none" edgeTop="brush" edgeBottom="zigzag" innerClassName="py-24">
          <div className="mx-auto max-w-6xl"><MotionLab /></div>
        </Section>

        <Section id="capas" innerClassName="pb-28 pt-36">
          <div className="mx-auto max-w-6xl"><CoverLab /></div>
        </Section>

        <ThemeSplit />

        <Section id="biblioteca" tone="primary" texture="both" edgeTop="wave" edgeBottom="torn" innerClassName="py-24">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <h2 className="stage-display text-4xl sm:text-6xl">{TOTAL} componentes. Todos ao vivo.</h2>
              <p className="mt-5 max-w-sm text-lg leading-8">Cada um com exemplo funcionando e o código para copiar.</p>
              <ButtonLink href="/componentes" tone="accent" size="lg" className="mt-8">Buscar um componente</ButtonLink>
              <Flower size={110} tone="accent" motion="spin" className="mt-14 hidden lg:block" />
            </div>
            <ul className="border-t-2 border-current">
              {GROUPS.map((g) => (
                <li key={g.id} className="border-b-2 border-current">
                  <Link href={`/componentes/${g.id}`} className="flex items-baseline justify-between gap-4 px-2 py-2.5 transition-[padding,background-color] hover:bg-black/20 hover:pl-5 focus-visible:outline-3 focus-visible:outline-accent">
                    <span className="stage-display text-2xl sm:text-4xl">{g.title}</span>
                    <span className="text-xl font-bold tabular-nums">{g.items.reduce((n, r) => n + countOf(r), 0)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="instalar" innerClassName="pb-28 pt-36">
          <div className="mx-auto max-w-6xl">
            <h2 className="stage-display max-w-3xl text-4xl sm:text-6xl">Coloque no seu projeto em três passos.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-base-content/75">Você precisa de um projeto com Next.js 16 e React 19. Para textura só nos destaques, como neste site, use <Code>{`<html data-texture="balanced">`}</Code>.</p>
            <ol className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
              <li className="min-w-0 space-y-3">
                <h3 className="text-2xl font-black">Instale os pacotes</h3>
                <CopyCode code={`${INSTALL}\nnpm install -D tailwindcss @tailwindcss/postcss daisyui`} />
              </li>
              <li className="min-w-0 space-y-3 lg:row-span-2">
                <h3 className="text-2xl font-black">Importe o estilo no globals.css</h3>
                <CopyCode code={CSS} />
              </li>
              <li className="min-w-0 space-y-3">
                <h3 className="text-2xl font-black">Use o primeiro componente</h3>
                <CopyCode code={USE} />
              </li>
            </ol>
            <div className="mt-20 flex flex-wrap items-center gap-8">
              <Mascot size={150} motion="wiggle" />
              <div>
                <p className="stage-display text-3xl sm:text-5xl">Agora é com você.</p>
                <div className="mt-5 flex flex-wrap gap-4">
                  <ButtonLink href="/componentes" size="lg">Ver componentes</ButtonLink>
                  <ButtonLink href={REPO} size="lg" tone="outline">Abrir no GitHub</ButtonLink>
                </div>
              </div>
              <Sparkle size={70} tone="accent" motion="float" className="ml-auto hidden md:block" />
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
