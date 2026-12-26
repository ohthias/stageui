"use client";

import { AmbientVideo, Button, ImageGallery, MediaDropzone, MediaGrid, MediaHero, StageImage, StageVideo, Tape, VideoEmbed, type MediaFrame } from "@robostage/stageui";
import { DemoList, Narrow, type Demo } from "./DemoList";
import { groupOf, type DemoKey } from "./names";
import { PHOTOS } from "../site/photos";

const IMGS = [PHOTOS.mesa, PHOTOS.robo, PHOTOS.podio, PHOTOS.equipe, PHOTOS.carros].map(({ src, alt, caption }) => ({ src, alt, caption }));
const FRAMES: MediaFrame[] = ["plain", "card", "polaroid", "sticker", "torn", "arch"];

const demos: Record<DemoKey<"midia">, Demo> = {
  StageImage: {
    wide: true,
    about: "Seis molduras e quatro efeitos de impressão.",
    code: `<StageImage src="/robo.webp" alt="…" frame="polaroid" tape tilt={-3} caption="Round 2" />
<StageImage src="/robo.webp" alt="…" effect="duotone" tone="secondary" />`,
    el: () => (
      <div className="space-y-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
          {FRAMES.map((f, i) => <StageImage key={f} src={IMGS[i % IMGS.length].src} alt={IMGS[i % IMGS.length].alt} frame={f} ratio="4/3" caption={f} />)}
        </div>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {(["none", "grain", "halftone", "duotone"] as const).map((e) => <StageImage key={e} src={PHOTOS.robo.src} alt={PHOTOS.robo.alt} effect={e} tone="primary" ratio="1/1" caption={e} />)}
        </div>
      </div>
    ),
  },
  Tape: { about: "Fita adesiva para prender o que quiser.", code: `<div className="relative"><Tape className="…" rotate={-4} />…</div>`, el: () => <Narrow><div className="relative bg-base-100 p-6 pt-10 text-center font-bold"><Tape className="absolute -top-3 left-1/2 -translate-x-1/2" rotate={-4} />Bilhete colado na bancada</div></Narrow> },
  MediaHero: { wide: true, about: "Abertura com imagem ou vídeo ao fundo.", code: `<MediaHero image="/podio.webp"><h1>…</h1></MediaHero>`, flush: true, el: () => <MediaHero image="/media/podio.webp" minHeight="20rem"><p className="text-4xl font-black">Dia de final</p><Button className="mt-4">Assistir</Button></MediaHero> },
  MediaGrid: { wide: true, about: "Mosaico, grade ou fotos espalhadas.", code: `<MediaGrid layout="scatter" items={[{ src, alt }, …]} />`, el: () => <MediaGrid layout="scatter" items={IMGS} /> },
  ImageGallery: { wide: true, about: "Clique para ampliar e passe com as setas.", code: `<ImageGallery columns={3} items={[{ src, alt, caption }, …]} />`, el: () => <ImageGallery columns={3} items={IMGS} /> },
  StageVideo: { about: "Player com controles da marca e atalhos de teclado.", code: `<StageVideo src="/round.mp4" poster="/mesa.webp" title="Round 2" frame="screen" badge="live" />`, el: () => <StageVideo src="/media/round.mp4" poster="/media/mesa.webp" title="Robôs e pódio" ratio="3/2" frame="screen" /> },
  AmbientVideo: { about: "Vídeo mudo de fundo, em repetição.", code: `<AmbientVideo src="/round.mp4" poster="/mesa.webp" />`, flush: true, el: () => <div className="relative h-72 overflow-hidden"><AmbientVideo src="/media/round.mp4" poster="/media/mesa.webp" className="absolute inset-0 size-full object-cover" /></div> },
  VideoEmbed: { about: "YouTube ou Vimeo, que só carregam no clique.", code: `<VideoEmbed provider="youtube" id="ID_DO_VIDEO" title="Abertura" poster="/podio.webp" />`, el: () => <VideoEmbed provider="youtube" id="aqz-KE-bpKQ" title="Big Buck Bunny, da Blender Foundation" poster="/media/equipe.webp" /> },
  MediaDropzone: { wide: true, about: "Valida e mostra a prévia. O envio fica com a sua tela.", code: `<MediaDropzone maxFiles={6} maxSizeMB={50} onChange={(files) => enviar(files)} />`, el: () => <MediaDropzone maxFiles={6} maxSizeMB={50} hint="Os arquivos não saem do seu navegador." /> },
};

export default function Midia() {
  return <DemoList rows={groupOf("midia")!.items} demos={demos} />;
}
