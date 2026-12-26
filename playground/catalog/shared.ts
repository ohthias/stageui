import type { Mission } from "@robostage/stageui";

export const MISSION: Mission = {
  id: "M03",
  name: "Resgate na área",
  mission: "A peça está totalmente dentro da área?",
  equipaments: true,
  type: ["switch"],
  points: 30,
  "sub-mission": [
    { submission: "Quantas cargas foram entregues?", type: ["range", 0, 4], points: 10 },
    { submission: "Onde o robô parou?", type: ["switch", "Fora", "Encostando", "Na base"], points: [0, 10, 20] },
  ],
};
export const RANKING = [
  { team: "Equipe Alfa", city: "Campinas", rounds: [240, 285, 260] },
  { team: "Mecatrônicos", city: "Recife", rounds: [225, 240, 270] },
  { team: "Garra Norte", city: "Belém", rounds: [180, 255, 230] },
  { team: "Circuito 7", city: "Curitiba", rounds: [210, 195, 245] },
];
export const RUNS = [
  { id: "1", saida: "Saída 1", tempo: 24, pontos: 85 },
  { id: "2", saida: "Saída 2", tempo: 31, pontos: 120 },
  { id: "3", saida: "Saída 3", tempo: 18, pontos: 40 },
];
