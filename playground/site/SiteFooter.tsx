import { Footer } from "@robostage/stageui";
import { GROUPS } from "../catalog/names";
import { NPM, REPO } from "./links";
import { PHOTOS } from "./photos";

const half = Math.ceil(GROUPS.length / 2);
const links = (from: number, to?: number) => GROUPS.slice(from, to).map((g) => ({ label: g.title, href: `/componentes/${g.id}` }));

export function SiteFooter() {
  return (
    <>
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
    <div id="creditos" className="border-t border-base-300 bg-base-100 px-6 py-5 text-sm leading-7 text-base-content/75">
      <div className="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-1">
        <p className="font-bold">Fotos</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          {Object.values(PHOTOS).map((p) => (
            <li key={p.src}>
              <a href={p.profile} className="underline underline-offset-4 hover:text-primary">{p.author}</a> na{" "}
              <a href={p.photo} className="underline underline-offset-4 hover:text-primary" aria-label={`Unsplash: ver a foto de ${p.author}`}>Unsplash</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
    </>
  );
}
