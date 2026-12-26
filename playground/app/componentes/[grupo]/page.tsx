import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, Section } from "@robostage/stageui";
import { VIEWS } from "../../../catalog";
import { GROUPS, groupOf } from "../../../catalog/names";
import { SiteFooter } from "../../../site/SiteFooter";
import { TopBar } from "../../../site/TopBar";

type Props = { params: Promise<{ grupo: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => GROUPS.map((g) => ({ grupo: g.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = groupOf((await params).grupo);
  return { title: g?.title, description: g?.about };
}

export default async function Page({ params }: Props) {
  const group = groupOf((await params).grupo);
  if (!group) notFound();
  const View = VIEWS[group.id];
  const next = GROUPS[(GROUPS.findIndex((g) => g.id === group.id) + 1) % GROUPS.length];
  const groups = (
    <ul className="flex gap-1 lg:flex-col">
      {GROUPS.map((g) => (
        <li key={g.id} className="shrink-0">
          <Link href={`/componentes/${g.id}`} aria-current={g.id === group.id ? "page" : undefined} className="block rounded-tl-lg rounded-br-lg px-3 py-2 font-semibold transition-colors hover:bg-base-content/10 aria-[current=page]:bg-primary aria-[current=page]:text-primary-content">
            {g.title}
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <>
      <TopBar />
      <Section texture="paper" innerClassName="px-4 pb-24 pt-0 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-x-10 lg:grid-cols-[13rem_minmax(0,1fr)]">
          <nav aria-label="Grupos de componentes" className="no-scrollbar -mx-4 overflow-x-auto px-4 py-4 lg:sticky lg:top-16 lg:mx-0 lg:max-h-[calc(100svh-4rem)] lg:self-start lg:overflow-y-auto lg:px-0 lg:py-10">
            {groups}
          </nav>
          <main id="conteudo" className="min-w-0 pt-4 lg:pt-10">
            <h1 className="stage-display text-5xl sm:text-7xl">{group.title}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-base-content/75">{group.about}</p>
            <div className="mt-12"><View /></div>
            <ButtonLink href={`/componentes/${next.id}`} tone="secondary" size="lg" className="mt-16">Próximo grupo: {next.title}</ButtonLink>
          </main>
        </div>
      </Section>
      <SiteFooter />
    </>
  );
}
