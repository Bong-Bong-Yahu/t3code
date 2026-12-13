// The Keelson Style 3 palette, the only theme the fork ships (dark only). Values are the
// desktop's tokens in Aegis (desktop/src/styles/s3.css). Amber is the "due" colour.
import type { ThemeColors, ThemeDefinition } from "@t3tools/shared/themePalettes";

const GROUND = "#0d0c0a";
const GLASS = "#181614";
const RAISED = "#1f1d1a";
const INK = "#f2ede4";
const TEXT = "#cfc8bc";
const DIM = "#a39c90";
const FAINT = "#968f84";
const ICON = "#e6e0d5";
const GOLD = "#e3c88f";
const ON_GOLD = "#1a1408";
const AMBER = "#e0a84f";
const DANGER = "#f08070";
const EDGE = "#fff0dc12";
const HAIR = "#fff0dc0f";

const colors: ThemeColors = {
  canvas: GROUND,
  chrome: GROUND,
  toolbar: GROUND,
  toolbarForeground: INK,
  toolbarBorder: HAIR,
  toolbarControl: RAISED,
  toolbarControlForeground: ICON,
  toolbarControlHover: "#2a2823",
  surface: GLASS,
  surfaceRaised: RAISED,
  surfaceOverlay: RAISED,
  text: TEXT,
  textMuted: DIM,
  border: EDGE,
  input: "#fff0dc18",
  focus: INK,
  accent: INK,
  accentForeground: GROUND,
  secondary: RAISED,
  secondaryForeground: TEXT,
  muted: RAISED,
  mutedForeground: DIM,
  placeholder: FAINT,
  secondaryLabel: DIM,
  iconMuted: FAINT,
  error: DANGER,
  errorForeground: DANGER,
  errorSurface: "#3a2320",
  warning: AMBER,
  warningForeground: AMBER,
  warningSurface: "#3a2d16",
  update: INK,
  updateForeground: GROUND,
  updateSurface: RAISED,
  accentSurface: RAISED,
  accentSurfaceForeground: INK,
  messageSurface: GOLD,
  messageForeground: ON_GOLD,
  messageAction: GOLD,
  messageActionForeground: ON_GOLD,
  messageActionHover: "#efd9a8",
  codeBackground: RAISED,
  codeForeground: ICON,
  searchMatchBackground: "#5a4a22",
  searchMatchForeground: INK,
  searchMatchActiveBackground: AMBER,
  searchMatchActiveForeground: ON_GOLD,
  sidebar: GLASS,
  sidebarForeground: TEXT,
  sidebarMutedForeground: FAINT,
  sidebarControlSurface: RAISED,
  sidebarRowHover: "#fff0dc0d",
  sidebarRowActive: "#fff0dc14",
  sidebarRowSelected: "#fff0dc14",
  sidebarBorder: EDGE,
  terminalBackground: GROUND,
  terminalForeground: TEXT,
  terminalCursor: INK,
  terminalSelection: "#fff0dc24",
  terminalScrollbar: "#2a2823",
  terminalScrollbarHover: "#3a3832",
};

export const KEELSON_THEME: ThemeDefinition = {
  id: "keelson",
  // oxlint-disable-next-line t3code/no-untranslated-copy -- the brand name is the same in every language
  label: "Keelson",
  appearance: "dark",
  colors,
};
