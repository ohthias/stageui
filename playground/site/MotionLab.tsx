"use client";

import { useState } from "react";
import { Bolt, Button, Card, Field, FlipNumber, Flower, Gear, Input, Magnetic, Mascot, Reveal, Shake, Sparkle, TiltCard, Typewriter, cn, confetti, setMotionPreference, useReducedMotion, type RevealEffect } from "@robostage/stageui";

const EFFECTS: [RevealEffect, string][] = [["drop", "Cair"], ["pop", "Pular"], ["slide-left", "Deslizar"], ["fade-up", "Subir"], ["blur", "Focar"]];

const tile = "stage-texture relative min-w-0 overflow-hidden rounded-tl-3xl rounded-br-3xl p-6 sm:p-8";

export function MotionLab() {
  const reduced = useReducedMotion();
  const [score, setScore] = useState(240);
  const [effect, setEffect] = useState<RevealEffect>("drop");
  const [run, setRun] = useState(0);
  const [tries, setTries] = useState(0);
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="stage-display max-w-3xl text-4xl sm:text-6xl">
          Tudo aqui <span className="text-accent"><Typewriter words={["cai.", "vira.", "treme.", "gira.", "comemora."]} /></span>
        </h2>
        {reduced && (
          <p className="max-w-sm text-base">
            Seu aparelho pede menos movimento, então quase tudo está parado.{" "}
            <button type="button" onClick={() => setMotionPreference("full")} className="cursor-pointer font-bold underline underline-offset-4">Animar mesmo assim</button>
          </p>
        )}
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-6">
        <div className={cn(tile, "stage-night lg:col-span-4")}>
          <p className="text-lg font-bold">Placar que vira</p>
          <FlipNumber value={score} minDigits={3} className="mt-4 text-[clamp(5.5rem,24vw,13rem)] font-black leading-none text-accent" />
          <div className="mt-6 flex flex-wrap gap-4">
            <Button onClick={() => setScore((s) => (s + 15) % 1000)}>+15</Button>
            <Button tone="secondary" onClick={() => setScore((s) => (s + 125) % 1000)}>+125</Button>
            <Button tone="accent" onClick={(e) => confetti(e.currentTarget, 90)}>Soltar confete</Button>
          </div>
        </div>
        <div className={cn(tile, "bg-accent text-[oklch(20%_0.015_60)] lg:col-span-2")}>
          <p className="text-lg font-bold">Stickers com corda</p>
          <div className="mt-6 grid min-h-60 grid-cols-2 place-items-center gap-6">
            <Gear size={104} tone="primary" motion="spin" />
            <Mascot size={100} motion="wiggle" />
            <Flower size={92} tone="secondary" motion="spin" />
            <div className="flex gap-3"><Bolt size={62} tone="primary" motion="wiggle" /><Sparkle size={50} tone="paper" motion="float" /></div>
          </div>
        </div>
        <div className={cn(tile, "bg-base-100 text-base-content lg:col-span-3")}>
          <p className="text-lg font-bold">Entradas</p>
          <div className="grid min-h-44 place-items-center py-4">
            <Reveal key={effect + run} effect={effect} duration={800}>
              <Card featured corner className="bg-primary px-10 text-primary-content"><p className="stage-display text-4xl">Cheguei!</p></Card>
            </Reveal>
          </div>
          <div className="flex flex-wrap gap-2">
            {EFFECTS.map(([id, label]) => (
              <Button key={id} size="sm" flat tone={id === effect ? "primary" : "outline"} aria-pressed={id === effect} onClick={() => { setEffect(id); setRun((n) => n + 1); }}>
                {label}
              </Button>
            ))}
          </div>
        </div>
        <div className="grid min-w-0 gap-5 sm:grid-cols-2 lg:col-span-3">
          <TiltCard className="min-w-0">
            <div className={cn(tile, "stage-crumpled grid h-full min-h-48 place-items-center bg-primary text-primary-content")}>
              <p className="stage-display text-center text-3xl">Incline com o mouse</p>
            </div>
          </TiltCard>
          <div className={cn(tile, "grid place-items-center bg-base-200 text-base-content")}>
            <Magnetic strength={0.5}><Button size="lg" tone="secondary">Tente me pegar</Button></Magnetic>
          </div>
          <div className={cn(tile, "bg-base-100 text-base-content sm:col-span-2")}>
            <Shake trigger={tries}>
              <Field label="Código da equipe" error={tries ? "Código não encontrado. Este é só um exemplo." : undefined}>
                <Input defaultValue="ALFA-00" />
              </Field>
            </Shake>
            <Button className="mt-3" size="sm" onClick={() => setTries((n) => n + 1)}>Errar de propósito</Button>
          </div>
        </div>
      </div>
    </>
  );
}
