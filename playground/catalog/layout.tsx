"use client";

import { Calendar, Home, Route, Settings, Trophy } from "lucide-react";
import { Button, Footer, Kbd, Logo, NavBadge, NavDisclosure, NavMenu, NavRow, Navbar, Section, Sidebar, ThemeToggle, setPerfPreference } from "@robostage/stageui";
import { DemoList, Narrow, Row, type Demo } from "./DemoList";
import { groupOf, type DemoKey } from "./names";

const LINKS = [{ label: "Eventos", href: "#Navbar", active: true }, { label: "Equipes", href: "#Navbar" }, { label: "Ranking", href: "#Navbar" }];
const NAV = [
  { href: "#NavMenu", label: "Rotas", description: "Desenhe cada saída", icon: <Route size={18} />, badge: "new" as const },
  { href: "#NavMenu", label: "Ranking", description: "Classificação ao vivo", icon: <Trophy size={18} /> },
];
const Info = ({ children }: { children: React.ReactNode }) => <p className="mx-auto max-w-prose text-center leading-7">{children}</p>;

const demos: Record<DemoKey<"layout">, Demo> = {
  Logo: { about: "A marca RoboStage em texto.", code: `<Logo logoSize="4xl" redirectIndex />`, el: () => <Row><Logo logoSize="5xl" /></Row> },
  ThemeToggle: { about: "Claro e escuro, com o tema novo crescendo a partir do botão.", code: `<ThemeToggle />`, el: () => <Row><ThemeToggle className="scale-150" /></Row> },
  Navbar: { wide: true, flush: true, about: "Barra do site, com menu de celular.", code: `<Navbar links={[{ label: "Eventos", href: "/eventos", active: true }]} cta={{ label: "Entrar", href: "/entrar" }} />`, el: () => <div className="min-h-64 [&>header]:static"><Navbar links={LINKS} cta={{ label: "Entrar", href: "#Navbar" }} /></div> },
  NavMenu: { wide: true, about: "Menu suspenso, linhas e a versão sanfona para o celular.", code: `<NavMenu label="Ferramentas" items={[{ href: "/rotas", label: "Rotas", badge: "new" }]} />`, el: () => <div className="grid min-h-60 items-start gap-8 sm:grid-cols-3"><NavMenu label="Ferramentas" items={NAV} /><div className="bg-base-100 p-2"><NavRow item={NAV[1]} /><p className="px-3 py-2"><NavBadge kind="new" /> <NavBadge kind="update" /></p></div><NavDisclosure label="Ferramentas" defaultOpen><NavRow item={NAV[0]} /></NavDisclosure></div> },
  Section: { wide: true, flush: true, about: "Faixa de página com tom, textura e bordas.", code: `<Section tone="primary" texture="crumpled" edgeTop="torn" edgeBottom="wave">…</Section>`, el: () => <div className="py-16"><Section tone="primary" texture="crumpled" edgeTop="torn" edgeBottom="wave" innerClassName="py-14"><p className="text-center text-3xl font-black">Uma seção inteira</p></Section></div> },
  Sidebar: { about: "Menu do painel, que recolhe.", code: `<Sidebar items={itens} activeHref="/painel" user={{ name: "Ana Souza" }} />`, el: () => <div className="mx-auto h-96"><Sidebar activeHref="#Sidebar" user={{ name: "Ana Souza", email: "ana@exemplo.com" }} items={[{ title: "Início", href: "#Sidebar", icon: Home }, { title: "Agenda", href: "#agenda", icon: Calendar, badge: 3 }, { title: "Ajustes", href: "#ajustes", icon: Settings }]} /></div> },
  Footer: { wide: true, flush: true, about: "Rodapé com o nome gigante.", code: `<Footer columns={[{ title: "Projeto", links: [{ label: "Sobre", href: "/sobre" }] }]} />`, el: () => <Footer columns={[{ title: "Projeto", links: [{ label: "Sobre", href: "#Footer" }, { label: "Contato", href: "#Footer" }] }]} /> },
  SkipLink: { about: "Atalho para pular o menu com o teclado.", code: `<SkipLink />  // no layout, antes do menu`, el: () => <Info>Recarregue a página e aperte <Kbd>Tab</Kbd>: ele aparece no canto.</Info> },
  KeyboardNav: { about: "Liga a navegação por teclado no app todo.", code: `<KeyboardNav />  // uma vez, no layout`, el: () => <Info>Não desenha nada. Fica uma vez no layout e cuida dos atalhos da página.</Info> },
  NavigationProgress: { about: "Barra fina no topo enquanto a próxima página carrega.", code: `import { NavigationProgress } from "@robostage/stageui/core/NavigationProgress";`, el: () => <Info>Aparece sozinha ao clicar em um link interno que demora.</Info> },
  Preloader: { about: "Tela da primeira visita, que sai quando a página fica pronta.", code: `<script dangerouslySetInnerHTML={{ __html: PRELOADER_BOOT_SCRIPT }} />
<Preloader />`, el: () => <Info>Aparece uma vez por visita. Se algo falhar, some sozinha em oito segundos.</Info> },
  PerfProbe: { about: "Mede os quadros e liga o modo leve em aparelhos lentos.", code: `<script dangerouslySetInnerHTML={{ __html: PERF_BOOT_SCRIPT }} />
<PerfProbe />`, el: () => <div className="space-y-4"><Info>Este site fica sempre no modo completo. Aqui você compara os dois.</Info><Row><Button size="sm" onClick={() => setPerfPreference("full")}>Completo</Button><Button size="sm" tone="outline" onClick={() => { document.documentElement.dataset.perf = "lite"; }}>Leve, até recarregar</Button></Row></div> },
  BodyPortal: { about: "Leva um elemento para o fim do body.", code: `<BodyPortal><MeuPainel /></BodyPortal>`, el: () => <Info>É o que modais e avisos usam para ficar acima de tudo.</Info> },
  PauseOffscreen: { about: "Para as animações do que saiu da tela.", code: `<PauseOffscreen className="…"><Gear motion="spin" /></PauseOffscreen>`, el: () => <Narrow><Info>Section e Marquee já usam. Coloque em volta dos seus enfeites animados.</Info></Narrow> },
};

export default function Layout() {
  return <DemoList rows={groupOf("layout")!.items} demos={demos} />;
}
