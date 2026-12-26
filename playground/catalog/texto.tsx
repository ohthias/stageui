"use client";

import { Clock, Ruler, Users } from "lucide-react";
import { ArticleHeader, ArticleLayout, Button, Callout, Code, Columns, FactList, Heading, Highlight, IconList, Kbd, MediaText, Prose, PullQuote, SplitText, Steps, TableOfContents, Text, TextBlock, Timeline } from "@robostage/stageui";
import { DemoList, Row, type Demo } from "./DemoList";
import { groupOf, type DemoKey } from "./names";

const toc = [{ id: "ArticleLayout", label: "Antes do round" }, { id: "ArticleHeader", label: "Na mesa", depth: 2 as const }, { id: "Prose", label: "Depois" }];

const demos: Record<DemoKey<"texto">, Demo> = {
  Heading: { about: "Seis níveis em Roboto black.", code: `<Heading level={2}>Round decisivo</Heading>`, el: () => <div className="space-y-2">{([1, 2, 3, 4] as const).map((l) => <Heading key={l} level={l} as="p">Nível {l}</Heading>)}</div> },
  Text: { about: "Variantes de corpo de texto.", code: `<Text variant="lead">Texto de abertura.</Text>`, el: () => <div className="space-y-2">{(["lead", "body", "small", "caption", "mono"] as const).map((v) => <Text key={v} variant={v}>{v}: o robô sai da base e segue a linha.</Text>)}</div> },
  Highlight: { about: "Bloco, marca-texto ou sublinhado à mão.", code: `<Highlight variant="marker" tone="accent">sem penalidade</Highlight>`, el: () => <p className="text-center text-2xl font-bold leading-loose">Round <Highlight variant="block">perfeito</Highlight>, <Highlight variant="marker" tone="accent">sem penalidade</Highlight> e <Highlight variant="underline">no tempo</Highlight>.</p> },
  Code: { about: "Código e teclas dentro do texto.", code: `<Code>npm run dev</Code>  <Kbd>Ctrl</Kbd>`, el: () => <p className="text-center">Rode <Code>npm run dev</Code> e aperte <Kbd>Ctrl</Kbd> <Kbd>C</Kbd> para parar.</p> },
  Prose: { about: "Texto longo com medida confortável.", code: `<Prose>{conteudoDoArtigo}</Prose>`, el: () => <Prose><h3>Calibre antes de sair</h3><p>Meça a luz da mesa <strong>no local</strong>. O valor da oficina raramente serve no torneio.</p><ul><li>Branco</li><li>Preto</li></ul></Prose> },
  TextBlock: { about: "Título, abertura e ações.", code: `<TextBlock title="Leve sua equipe" highlight="para a mesa" lead="…" actions={…} />`, el: () => <TextBlock level={3} title="Leve sua equipe" highlight="para a mesa" lead="As inscrições vão até o fim do mês." actions={<Button>Inscrever</Button>} /> },
  SplitText: { wide: true, about: "Título fixo de um lado, texto do outro.", code: `<SplitText title="Como pontuamos">…</SplitText>`, el: () => <SplitText title="Como pontuamos"><p>Cada missão tem um valor. O juiz marca o que está na mesa quando o tempo acaba, e a equipe confere antes de assinar.</p></SplitText> },
  Columns: { about: "Texto corrido em colunas.", code: `<Columns count={2}>…</Columns>`, el: () => <Columns count={2}><p>O primeiro teste mede tempo. O segundo mede repetição: dez saídas iguais valem mais que uma perfeita.</p><p>Anote a bateria. Um robô com carga baixa gira menos e erra a curva.</p></Columns> },
  IconList: { wide: true, about: "Lista curta com ícones.", code: `<IconList columns={3} items={[{ icon: <Clock />, title: "2:30", text: "por round" }]} />`, el: () => <IconList columns={3} items={[{ icon: <Clock />, title: "Dois minutos e meio", text: "É o tempo de cada round.", tone: "primary" }, { icon: <Users />, title: "Dois na mesa", text: "O resto torce de perto.", tone: "secondary" }, { icon: <Ruler />, title: "Cabe na base", text: "Robô e anexos dentro da área.", tone: "accent" }]} /> },
  Steps: { wide: true, about: "Passo a passo, na horizontal ou na vertical.", code: `<Steps items={[{ title: "Monte", text: "…" }]} />`, el: () => <Steps items={[{ title: "Monte", text: "Comece pela base." }, { title: "Teste", text: "Dez saídas seguidas." }, { title: "Ajuste", text: "Uma mudança por vez." }]} /> },
  PullQuote: { about: "Citação grande no meio do texto.", code: `<PullQuote author="Bit" role="mascote">…</PullQuote>`, el: () => <PullQuote author="Bit" role="Mascote">Repetir é mais difícil que acertar uma vez.</PullQuote> },
  Callout: { about: "Seis tipos de aviso.", code: `<Callout type="tip" title="Leve reserva">…</Callout>`, el: () => <div className="space-y-3"><Callout type="tip" title="Leve reserva">Uma bateria cheia resolve metade dos sustos.</Callout><Callout type="rule" title="Regra">Só duas pessoas na mesa.</Callout><Callout type="danger" title="Atenção">Desligue o robô antes de trocar o anexo.</Callout></div> },
  FactList: { about: "Pares de rótulo e valor.", code: `<FactList items={[{ label: "Peso", value: "1,2 kg" }]} />`, el: () => <FactList columns={2} items={[{ label: "Peso", value: "1,2 kg" }, { label: "Motores", value: "4" }, { label: "Sensores", value: "3" }, { label: "Rodas", value: "56 mm" }]} /> },
  Timeline: { about: "Programação do dia, com o momento atual.", code: `<Timeline items={[{ time: "09:00", title: "Abertura", current: true }]} />`, el: () => <Timeline items={[{ time: "08:00", title: "Credenciamento" }, { time: "09:00", title: "Round 1", text: "Mesas A e B", current: true }, { time: "11:30", title: "Sala de avaliação" }]} /> },
  MediaText: { wide: true, about: "Imagem ao lado do texto.", code: `<MediaText image="/robo.webp" alt="…" frame="polaroid">…</MediaText>`, el: () => <MediaText image="/media/robo.webp" alt="Ilustração de um robô com garra" frame="polaroid"><Heading level={3}>Garra nova, saída nova</Heading><p className="mt-3">A troca de anexo caiu para poucos segundos e abriu espaço para mais uma missão.</p></MediaText> },
  ArticleHeader: { wide: true, about: "Topo de notícia ou artigo.", code: `<ArticleHeader tags={["Mecânica"]} title="Um chassi que não entorta" author="Ana" readingTime="4 min" />`, el: () => <ArticleHeader tags={["Mecânica"]} title="Um chassi que não entorta" lead="O que mudou depois de cinquenta saídas." author="Ana" role="Mecânica" date="12 de março" readingTime="4 min" /> },
  TableOfContents: { about: "Índice com o trecho atual marcado.", code: `<TableOfContents items={toc} activeId="mesa" />`, el: () => <TableOfContents items={toc} activeId="ArticleHeader" /> },
  ArticleLayout: { wide: true, about: "Artigo com índice lateral.", code: `<ArticleLayout toc={<TableOfContents items={toc} />}><Prose>…</Prose></ArticleLayout>`, el: () => <ArticleLayout toc={<TableOfContents items={toc} />}><Prose><h3>Antes do round</h3><p>Confira cabos, bateria e a posição do robô na base. Uma pessoa lê a lista, outra confirma.</p></Prose></ArticleLayout> },
};

export default function Texto() {
  return <DemoList rows={groupOf("texto")!.items} demos={demos} />;
}
