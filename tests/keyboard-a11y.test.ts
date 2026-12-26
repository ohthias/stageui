import vm from "node:vm";
import { describe, expect, it } from "vitest";
import { A11Y_BOOT_SCRIPT, CONTRAST_STORAGE_KEY, MOTION_STORAGE_KEY } from "../src/core/a11y-prefs.ts";
import { nextIndex, rovingTabIndex } from "../src/core/keyboard.ts";

describe("setas em grupos (abas, rádios, menus)", () => {
  it("anda e dá a volta nas pontas", () => {
    expect(nextIndex("ArrowRight", 0, 3, "horizontal")).toBe(1);
    expect(nextIndex("ArrowRight", 2, 3, "horizontal")).toBe(0);
    expect(nextIndex("ArrowLeft", 0, 3, "horizontal")).toBe(2);
    expect(nextIndex("Home", 2, 3, "vertical")).toBe(0);
    expect(nextIndex("End", 0, 3, "vertical")).toBe(2);
  });

  it("ignora teclas que não são do grupo", () => {
    expect(nextIndex("ArrowDown", 0, 3, "horizontal")).toBeNull();
    expect(nextIndex("ArrowRight", 0, 3, "vertical")).toBeNull();
    expect(nextIndex("a", 0, 3, "both")).toBeNull();
    expect(nextIndex("Home", 0, 0, "both")).toBeNull();
  });

  it("entra na lista pelo começo ou pelo fim quando nada está focado", () => {
    expect(nextIndex("ArrowDown", -1, 4, "vertical")).toBe(0);
    expect(nextIndex("ArrowUp", -1, 4, "vertical")).toBe(3);
  });

  it("só um item recebe o Tab: o escolhido ou, sem escolha, o primeiro habilitado", () => {
    const tabs = (items: { active: boolean; disabled?: boolean }[]) => items.map((_, i) => rovingTabIndex(i, items));
    expect(tabs([{ active: false }, { active: true }, { active: false }])).toEqual([-1, 0, -1]);
    expect(tabs([{ active: false, disabled: true }, { active: false }])).toEqual([-1, 0]);
    expect(tabs([{ active: true, disabled: true }, { active: false }])).toEqual([-1, 0]);
  });
});

describe("preferências antes da 1ª pintura", () => {
  const boot = (saved: Record<string, string>) => {
    const attrs: Record<string, string> = {};
    vm.runInNewContext(A11Y_BOOT_SCRIPT, {
      document: { documentElement: { setAttribute: (k: string, v: string) => (attrs[k] = v) } },
      localStorage: { getItem: (k: string) => saved[k] ?? null },
    });
    return attrs;
  };

  it("sem escolha, não força nada: vale o sistema", () => {
    expect(boot({})).toEqual({});
    expect(boot({ [MOTION_STORAGE_KEY]: "lixo" })).toEqual({});
  });

  it("aplica o que a pessoa escolheu", () => {
    expect(boot({ [MOTION_STORAGE_KEY]: "off", [CONTRAST_STORAGE_KEY]: "more" })).toEqual({
      "data-motion": "off",
      "data-contrast": "more",
    });
  });
});
