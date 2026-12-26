/* Stage UI — ponto de entrada da biblioteca de componentes do RoboStage. */

export * from "./lib.ts";

// núcleo
export * from "./core/Button.tsx";
export * from "./core/Tag.tsx";
export * from "./core/Card.tsx";
export * from "./core/Heading.tsx";
export * from "./core/Form.tsx";
export * from "./core/Data.tsx";
export * from "./core/Interactive.tsx";
export * from "./core/Modals.tsx";
export * from "./core/Motion.tsx";
export * from "./core/StageLoader.tsx";
export * from "./core/Preloader.tsx";
export * from "./core/Perf.tsx";
export * from "./core/perf-script.ts";
export * from "./core/Toasts.tsx";
export * from "./core/Typography.tsx";
export * from "./core/Media.tsx";
export * from "./core/MediaClient.tsx";
export * from "./core/Portal.tsx";
export * from "./core/SkipLink.tsx";
export * from "./core/KeyboardNav.tsx";
export * from "./core/keyboard.ts";
export * from "./core/a11y-prefs.ts";
export * from "./core/AmbientVideo.tsx";

// decoração
export * from "./decor/Stickers.tsx";
export * from "./decor/Edges.tsx";
export * from "./decor/Marquee.tsx";

// layout
export * from "./layout/Brand.tsx";
export * from "./layout/Navbar.tsx";
export * from "./layout/NavMenu.tsx";
export * from "./layout/Sections.tsx";
export * from "./layout/Sidebar.tsx";

// plataforma
export * from "./platform/MissionScorer.tsx";
export * from "./platform/Timer.tsx";
export * from "./platform/Competition.tsx";
export * from "./platform/Dashboard.tsx";
export * from "./platform/PageHeader.tsx";
export * from "./platform/InfoCards.tsx";
export * from "./platform/Checklist.tsx";
export * from "./platform/MoreCards.tsx";
export * from "./platform/necta.ts";
export * from "./platform/MoreCardsClient.tsx";

// capas
export * from "./covers/Covers.tsx";
export * from "./covers/CoverPicker.tsx";

// kit ferramenta (QuickBrick, StageBook, LabTest)
export * from "./tool/Tool.tsx";
export * from "./tool/Shortcuts.tsx";
export * from "./tool/MoveSelect.tsx";
export * from "./tool/kit-classes.ts";
