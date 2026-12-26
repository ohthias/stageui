import type { ComponentType } from "react";
import Animacoes from "./animacoes";
import Capas from "./capas";
import Cards from "./cards";
import Dados from "./dados";
import Decoracao from "./decoracao";
import Ferramenta from "./ferramenta";
import Formularios from "./formularios";
import Layout from "./layout";
import Midia from "./midia";
import Modais from "./modais";
import Nucleo from "./nucleo";
import Plataforma from "./plataforma";
import Texto from "./texto";
import type { GroupId } from "./names";

export const VIEWS: Record<GroupId, ComponentType> = {
  nucleo: Nucleo,
  formularios: Formularios,
  dados: Dados,
  animacoes: Animacoes,
  modais: Modais,
  texto: Texto,
  cards: Cards,
  plataforma: Plataforma,
  midia: Midia,
  capas: Capas,
  decoracao: Decoracao,
  layout: Layout,
  ferramenta: Ferramenta,
};
