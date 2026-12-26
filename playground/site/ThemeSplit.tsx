import { Trophy } from "lucide-react";
import { AwardCard, Button, Input, MatchCard, StatusBadge } from "@robostage/stageui";

const THEMES = [["lightScheme", "Claro"], ["darkScheme", "Escuro"]] as const;

/** Os mesmos componentes nos dois temas, lado a lado. */
export function ThemeSplit() {
  return (
    <section id="temas" aria-label="Temas" className="grid lg:grid-cols-2">
      {THEMES.map(([theme, name], i) => (
        <div key={theme} data-theme={theme} className="stage-paper min-w-0 bg-base-200 px-5 py-20 text-base-content sm:px-10 lg:py-28">
          <div className={`mx-auto max-w-md ${i ? "lg:ml-6" : "lg:mr-6"}`}>
            <h2 className="stage-display text-6xl sm:text-8xl">{name}</h2>
            <p className="mt-4 text-lg text-base-content/75">{i ? "O papel vira cartolina preta." : "A mesma tinta do site do RoboStage."}</p>
            <div className="mt-8 space-y-6">
              <MatchCard round="Final" table="Mesa A" time="17:00" status="live" home={{ team: "Equipe Alfa", score: 285 }} away={{ team: "Mecatrônicos", score: 282 }} />
              <AwardCard icon={<Trophy />} title="Mesa limpa" description="Round sem penalidade." tone="accent" unlocked date="12 mar" />
              <Input aria-label={`Campo de exemplo, tema ${name.toLowerCase()}`} placeholder="Buscar equipe" />
              <div className="flex flex-wrap items-center gap-4"><Button>Salvar</Button><Button tone="outline">Cancelar</Button><StatusBadge status="open" /></div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
