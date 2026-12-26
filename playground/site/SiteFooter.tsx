import { Footer } from "@robostage/stageui";
import { GROUPS } from "../catalog/names";
import { NPM, REPO } from "./links";

const half = Math.ceil(GROUPS.length / 2);
const links = (from: number, to?: number) => GROUPS.slice(from, to).map((g) => ({ label: g.title, href: `/componentes/${g.id}` }));

export function SiteFooter() {
  return (
    <Footer
      note="Stage UI é a biblioteca de componentes do RoboStage. Código aberto, licença MIT."
      columns={[
        { title: "Componentes", links: links(0, half) },
        { title: "Mais componentes", links: links(half) },
        {
          title: "Projeto",
          links: [
            { label: "GitHub", href: REPO },
            { label: "npm", href: NPM },
            { label: "Novidades", href: `${REPO}/blob/HEAD/CHANGELOG.md` },
            { label: "RoboStage", href: "https://robostage.com.br" },
          ],
        },
      ]}
    />
  );
}
