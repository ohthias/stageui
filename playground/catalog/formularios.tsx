"use client";

import { Bot, Info, Search, Users } from "lucide-react";
import { useState } from "react";
import { Button, Field, Input, PillChoice, Select, Stepper, SwitchRow, Textarea, useToast } from "@robostage/stageui";
import { ChipGroup, DialogNote, Field as DialogField, FieldGroup, FormDialog, OptionCard, ToggleRow } from "@robostage/stageui/core/FormDialog";
import { DemoList, Narrow, Row, type Demo } from "./DemoList";
import { groupOf, type DemoKey } from "./names";

function Switches() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  return (
    <Narrow>
      <SwitchRow label="Avisar a equipe" description="Mensagem quando o round começar." checked={a} onChange={setA} />
      <SwitchRow label="Placar público" checked={b} onChange={setB} tone="secondary" />
    </Narrow>
  );
}
function Pills() {
  const [v, setV] = useState("garra");
  return <Row><PillChoice label="Anexo" value={v} onChange={setV} options={[{ value: "garra", label: "Garra" }, { value: "pa", label: "Pá" }, { value: "ima", label: "Ímã" }]} /></Row>;
}
function Step() {
  const [v, setV] = useState(5);
  return <Row><Stepper label="Execuções" value={v} onChange={setV} min={1} max={20} /></Row>;
}
function Dialog() {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState("robo");
  const [league, setLeague] = useState("fll");
  const [pub, setPub] = useState(true);
  const { addToast } = useToast();
  return (
    <Row>
      <Button onClick={() => setOpen(true)}>Novo projeto</Button>
      <FormDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Novo projeto"
        description="Você pode mudar tudo depois."
        onSubmit={() => {
          setOpen(false);
          addToast("Projeto criado (demonstração).", "success");
        }}
        footer={<><Button tone="ghost" onClick={() => setOpen(false)}>Cancelar</Button><Button type="submit">Criar</Button></>}
      >
        <div className="space-y-5">
          <DialogField label="Nome"><Input placeholder="Bitzinho" /></DialogField>
          <FieldGroup legend="Tipo">
            <div className="grid gap-3 sm:grid-cols-2">
              <OptionCard active={kind === "robo"} onClick={() => setKind("robo")} icon={<Bot size={18} />} title="Robô" description="Versões e testes" />
              <OptionCard active={kind === "equipe"} onClick={() => setKind("equipe")} icon={<Users size={18} />} title="Equipe" description="Tarefas e agenda" />
            </div>
          </FieldGroup>
          <FieldGroup legend="Liga">
            <ChipGroup ariaLabel="Liga" value={league} onChange={setLeague} options={[{ value: "fll", label: "FLL" }, { value: "obr", label: "OBR" }, { value: "ftc", label: "FTC" }]} />
          </FieldGroup>
          <ToggleRow title="Projeto público" description="Qualquer pessoa pode ver." checked={pub} onChange={setPub} />
          <DialogNote icon={<Info size={16} />}>Nada é salvo nesta demonstração.</DialogNote>
        </div>
      </FormDialog>
    </Row>
  );
}

const demos: Record<DemoKey<"formularios">, Demo> = {
  Field: {
    about: "Rótulo, dica e erro já ligados ao campo.",
    code: `<Field label="Equipe" hint="Como aparece no placar">
  <Input icon={<Search />} placeholder="Equipe Alfa" />
</Field>
<Field label="Código" error="Use 6 letras."><Input defaultValue="ABC" /></Field>`,
    el: () => (
      <Narrow>
        <Field label="Equipe" hint="Como aparece no placar"><Input icon={<Search size={16} />} placeholder="Equipe Alfa" /></Field>
        <Field label="Código" error="Use 6 letras."><Input defaultValue="ABC" /></Field>
      </Narrow>
    ),
  },
  Textarea: { about: "Texto livre, com o mesmo acabamento do Input.", code: `<Field label="Observações"><Textarea rows={3} /></Field>`, el: () => <Narrow><Field label="Observações"><Textarea rows={3} placeholder="O que mudou desde o último teste?" /></Field></Narrow> },
  Select: { about: "Lista nativa, boa no celular e no teclado.", code: `<Field label="Mesa"><Select><option>Mesa A</option></Select></Field>`, el: () => <Narrow><Field label="Mesa"><Select><option>Mesa A</option><option>Mesa B</option></Select></Field></Narrow> },
  SwitchRow: { about: "Liga e desliga com descrição.", code: `<SwitchRow label="Avisar a equipe" checked={on} onChange={setOn} />`, el: Switches },
  PillChoice: { about: "Uma escolha entre poucas opções visíveis.", code: `<PillChoice label="Anexo" value={v} onChange={setV} options={[{ value: "garra", label: "Garra" }, …]} />`, el: Pills },
  Stepper: { about: "Número com botões grandes para o toque.", code: `<Stepper label="Execuções" value={n} onChange={setN} min={1} max={20} />`, el: Step },
  FormDialog: {
    wide: true,
    about: "Formulário completo em diálogo, com cartões de opção e grupos. Importe pelo arquivo.",
    code: `import { FormDialog, Field, OptionCard } from "@robostage/stageui/core/FormDialog";

<FormDialog open={open} onClose={close} title="Novo projeto" onSubmit={criar} footer={…}>
  <Field label="Nome"><Input /></Field>
</FormDialog>`,
    el: Dialog,
  },
};

export default function Formularios() {
  return <DemoList rows={groupOf("formularios")!.items} demos={demos} />;
}
