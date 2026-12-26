import { StageLoader } from "@robostage/stageui";

export const metadata = { title: "StageLoader", robots: { index: false } };

/** Página solta, mostrada num iframe do catálogo: o StageLoader ocupa a tela toda. */
export default function Page() {
  return <StageLoader kicker="Exemplo" messages={["Ligando motores…", "Calibrando sensores…", "Quase lá…"]} />;
}
