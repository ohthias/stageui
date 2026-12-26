import type { CSSProperties } from "react";
import { cn, textureClass, type Texture } from "../lib.ts";
import { edgeMask, EDGE_SHAPES, type EdgeVariant } from "./edge-shapes.ts";

export type { EdgeVariant } from "./edge-shapes.ts";

/* ------------------------------------------------------------------ */
/*  Bordas de seção                                                    */
/*                                                                     */
/*  Uma borda é um bloco da cor da seção, com a textura da seção, e    */
/*  recortado por uma máscara SVG (as formas ficam em edge-shapes.ts). */
/*  Coloque no topo de uma seção com a cor DESTA seção                 */
/*  (direction="up") ou no rodapé (direction="down").                  */
/* ------------------------------------------------------------------ */

export type EdgeProps = {
  /** Cor de preenchimento (normalmente a cor da seção que "invade"). */
  color?: string;
  /** "up" = bicos para cima (topo da seção) · "down" = espelhado (rodapé). */
  direction?: "up" | "down";
  /** Altura em px. O desenho cresce junto, sem deformar. */
  height?: number;
  /** Espelha na horizontal (útil na diagonal e no pincel). */
  flip?: boolean;
  /** A mesma textura da seção, para a emenda não aparecer. */
  texture?: Texture;
  /**
   * Segunda camada atrás da forma: a fibra clara do papel rasgado, a onda de
   * trás, a sombra da curva. Só existe nas orgânicas e nas de forma única.
   */
  echo?: boolean;
  /**
   * Uso da `<Section>`, no rodapé: o bloco cobre a seção inteira e só a forma
   * aparece. Assim um desenho grande (amassado) segue da seção para a borda
   * no ponto exato, seja qual for a altura.
   */
  spanSection?: boolean;
  className?: string;
};

export function SectionEdge({
  variant,
  color,
  direction = "up",
  height,
  flip = false,
  texture = "both",
  echo = true,
  spanSection = false,
  className,
}: EdgeProps & { variant: EdgeVariant }) {
  const shape = EDGE_SHAPES[variant];
  const h = height ?? shape.h;
  const fill = color ?? shape.color;
  const down = direction === "down";
  return (
    <span aria-hidden data-edge={variant} data-direction={direction} className={cn("stage-edge", className)} style={spanSection ? { height: `calc(100% + ${h - 1}px)` } : { height: h }}>
      {echo && shape.echo && (
        <span
          style={{
            ...edgeMask(variant, "echo", h, down, flip, spanSection),
            background: shape.echoColor ? shape.echoColor(fill) : fill,
            opacity: shape.echoColor ? undefined : 0.35,
          }}
        />
      )}
      <span
        className={textureClass[texture]}
        style={
          {
            ...edgeMask(variant, "d", h, down, flip, spanSection),
            position: "absolute",
            background: fill,
            "--stage-texture-y": down ? "0" : "100%",
          } as CSSProperties
        }
      />
    </span>
  );
}

/* Um componente por borda, para quem prefere importar pelo nome. */
const edge = (variant: EdgeVariant) => {
  const Edge = (props: EdgeProps) => <SectionEdge variant={variant} {...props} />;
  Edge.displayName = `${variant[0].toUpperCase()}${variant.slice(1)}Edge`;
  return Edge;
};

/** Festonado de semicírculos. */
export const ScallopEdge = edge("scallop");
/** Onda suave, com uma segunda onda atrás. */
export const WaveEdge = edge("wave");
/** Papel rasgado, com a fibra clara aparecendo no rasgo. */
export const TornEdge = edge("torn");
/** Zigue-zague de pontas levemente arredondadas. */
export const ZigzagEdge = edge("zigzag");
/** Pirâmides de degraus, estética de 8 bits. */
export const PixelEdge = edge("pixel");
/** Corte diagonal de ponta a ponta. `flip` inverte a inclinação. */
export const SlantEdge = edge("slant");
/** Arco único. `concave` vira uma tigela. */
export const CurveEdge = ({ concave, ...props }: EdgeProps & { concave?: boolean }) => <SectionEdge variant={concave ? "bowl" : "curve"} {...props} />;
/** Picote de ingresso. */
export const TicketEdge = edge("ticket");
/** Bandeira quadriculada. */
export const CheckerEdge = edge("checker");
/** Dentes de engrenagem. */
export const GearEdge = edge("gear");
/** Pinos de encaixe. */
export const StudsEdge = edge("studs");
/** Trilhas de placa com pontos de solda. */
export const CircuitEdge = edge("circuit");
/** Nuvens, com uma segunda fileira atrás. */
export const CloudEdge = edge("cloud");
/** Tinta escorrendo: use no rodapé (direction="down"). */
export const DripEdge = edge("drip");
/** Pincelada seca, com cerdas soltas. */
export const BrushEdge = edge("brush");

/** Registro: `EDGES["wave"]` é o componente da onda. */
export const EDGES = {
  scallop: ScallopEdge,
  wave: WaveEdge,
  torn: TornEdge,
  zigzag: ZigzagEdge,
  pixel: PixelEdge,
  slant: SlantEdge,
  curve: CurveEdge,
  bowl: edge("bowl"),
  ticket: TicketEdge,
  checker: CheckerEdge,
  gear: GearEdge,
  studs: StudsEdge,
  circuit: CircuitEdge,
  cloud: CloudEdge,
  drip: DripEdge,
  brush: BrushEdge,
} satisfies Record<EdgeVariant, (props: EdgeProps) => React.ReactNode>;
