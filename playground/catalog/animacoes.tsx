"use client";

import { useState, type ReactNode } from "react";
import { Button, Card, CountUp, Field, FlipNumber, Gear, Input, Magnetic, Parallax, Reveal, ScrollProgress, Shake, Stagger, StickerTag, TiltCard, Typewriter, useCelebrate, type RevealEffect } from "@robostage/stageui";
import RevealOnScroll from "@robostage/stageui/core/RevealOnScroll";
import { DemoList, Narrow, Row, type Demo } from "./DemoList";
import { groupOf, type DemoKey } from "./names";

/** Remonta o conteúdo para a entrada rodar de novo. */
function Replay({ children }: { children: ReactNode }) {
  const [n, setN] = useState(0);
  return (
    <div className="space-y-6">
      <div key={n} className="min-h-20">{children}</div>
      <Row><Button size="sm" tone="outline" onClick={() => setN((x) => x + 1)}>Repetir</Button></Row>
    </div>
  );
}
const EFFECTS: RevealEffect[] = ["fade", "fade-up", "fade-down", "slide-left", "slide-right", "pop", "blur", "drop"];

function Flip() {
  const [v, setV] = useState(240);
  return <Row><FlipNumber value={v} minDigits={3} className="text-6xl font-black" /><Button onClick={() => setV((x) => (x + 35) % 1000)}>+35</Button></Row>;
}
function ShakeDemo() {
  const [n, setN] = useState(0);
  return (
    <Narrow>
      <Shake trigger={n}><Field label="Código da equipe" error={n ? "Código não encontrado." : undefined}><Input defaultValue="ALFA-00" /></Field></Shake>
      <Button size="sm" onClick={() => setN((x) => x + 1)}>Entrar</Button>
    </Narrow>
  );
}
function Confetti() {
  const celebrate = useCelebrate();
  return <Row><Button size="lg" tone="accent" onClick={celebrate}>Bater recorde</Button></Row>;
}

const demos: Record<DemoKey<"animacoes">, Demo> = {
  Reveal: {
    wide: true,
    about: "Entrada quando o bloco aparece na tela. Oito efeitos.",
    code: `<Reveal effect="pop" delay={100}>…</Reveal>`,
    el: () => (
      <Replay>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {EFFECTS.map((e) => <Reveal key={e} effect={e} duration={700}><Card className="text-center font-bold">{e}</Card></Reveal>)}
        </div>
      </Replay>
    ),
  },
  Stagger: { about: "Os filhos entram em fila.", code: `<Stagger step={80}>{itens}</Stagger>`, el: () => <Replay><Stagger step={110} effect="pop" className="flex flex-wrap justify-center gap-3">{["Montar", "Testar", "Medir", "Ajustar"].map((t) => <StickerTag key={t} size="lg" tone="secondary">{t}</StickerTag>)}</Stagger></Replay> },
  CountUp: { about: "Conta até o valor quando entra na tela.", code: `<CountUp value={285} suffix=" pts" />`, el: () => <Replay><p className="text-center text-6xl font-black"><CountUp value={285} suffix=" pts" /></p></Replay> },
  FlipNumber: { about: "Placar que vira só os dígitos que mudaram.", code: `<FlipNumber value={score} minDigits={3} />`, el: Flip },
  Typewriter: { about: "Palavras digitadas em sequência.", code: `<Typewriter words={["robótica", "estratégia", "torcida"]} />`, el: () => <p className="text-center text-3xl font-black">Feito de <span className="text-primary"><Typewriter words={["robótica", "estratégia", "torcida"]} /></span></p> },
  TiltCard: { about: "Inclina seguindo o mouse.", code: `<TiltCard><Card featured>…</Card></TiltCard>`, el: () => <Narrow><TiltCard><Card featured corner texture="crumpled" className="bg-accent text-accent-content"><p className="py-6 text-center text-2xl font-black">Passe o mouse</p></Card></TiltCard></Narrow> },
  Magnetic: { about: "O elemento é puxado pelo cursor.", code: `<Magnetic><Button>Inscrever</Button></Magnetic>`, el: () => <Row><Magnetic strength={0.4}><Button size="lg">Chegue perto</Button></Magnetic></Row> },
  Shake: { about: "Treme quando o trigger muda, para avisar de um erro.", code: `<Shake trigger={tentativas}><Field error={erro} …/></Shake>`, el: ShakeDemo },
  Parallax: { about: "Anda em outra velocidade durante a rolagem.", code: `<Parallax speed={0.1}><Gear size={80} /></Parallax>`, el: () => <Row className="gap-10"><Parallax speed={0.25}><Gear size={96} tone="accent" /></Parallax><Parallax speed={-0.2}><Gear size={64} tone="secondary" /></Parallax></Row> },
  ScrollProgress: { about: "Barra de leitura presa no topo. É a que está nesta página.", code: `<ScrollProgress />`, el: () => <><ScrollProgress /><p className="text-center font-semibold">Role a página e olhe para o topo.</p></> },
  RevealOnScroll: { about: "Entrada simples por direção. Importe pelo arquivo; em código novo, prefira Reveal.", code: `import RevealOnScroll from "@robostage/stageui/core/RevealOnScroll";`, el: () => <Replay><RevealOnScroll direction="left"><Card className="text-center font-bold">Vim da direita</Card></RevealOnScroll></Replay> },
  confetti: { about: "Festa curta, saindo do botão clicado.", code: `<Button onClick={(e) => confetti(e.currentTarget)}>Bater recorde</Button>`, el: Confetti },
};

export default function Animacoes() {
  return <DemoList rows={groupOf("animacoes")!.items} demos={demos} />;
}
