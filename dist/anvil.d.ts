import * as React from "react";

// The script sets window.Pulse and window.Anvil to the same object, so Pulse.Button and Anvil.Button both work.

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Emphasis. primary = the main action on a page; secondary = an important alternative; tertiary = a lower-priority standalone action that looks like a link. Default "primary". */
  variant?: "primary" | "secondary" | "tertiary";
  /** Red treatment for actions that delete or can't be undone. Default false. */
  destructive?: boolean;
  /** Only tertiary buttons have a small size (14px label). Default "default". */
  size?: "default" | "small";
  /** Where the icon sits. Default "none". */
  icon?: "none" | "left" | "right";
  /** An Anvil icon to show. Default "plus". */
  iconName?: IconName;
  /** A custom icon instead of an Anvil one. Pass a 16px SVG that uses currentColor. */
  iconNode?: React.ReactNode;
  /** Shows a spinner and disables the button. The spinner replaces the icon, or sits on the right when there is none. */
  loading?: boolean;
  disabled?: boolean;
  /** Renders an <a> instead of a <button>, for navigation. */
  href?: string;
  /** Forces a visual state for documentation and prototypes. Leave unset in real use. */
  state?: "hover" | "focus" | "pressed";
  /** The label. Keep it to a short verb phrase. */
  children: React.ReactNode;
}

export declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;
export declare function PlusIcon(): React.ReactElement;

/** Every icon exported from the Anvil Figma Icons page. */
export type IconName = "home" | "ellipsis" | "menu" | "arrow-left" | "arrow-right" | "arrow-down" | "arrow-up" | "search" | "reload" | "refresh" | "external-link" | "unlock" | "lock" | "close" | "close-circle" | "check" | "check-circle" | "alert" | "error" | "info" | "bullet" | "bookmark" | "link" | "unlink" | "plus" | "plus-circle" | "minus" | "remove" | "filter" | "logs" | "trash" | "edit" | "calendar" | "calendar-plus" | "attachment" | "camera" | "photo" | "copy" | "blood-sugar" | "blood-pressure" | "behavioral-health" | "weight" | "food" | "steps" | "library" | "heart-pulse" | "doctor-bag" | "stethoscope" | "checklist" | "no-smoking" | "coronavirus" | "wheelchair" | "medical-info" | "medicine" | "stop" | "primary-care" | "health-info" | "profile" | "group" | "language" | "device" | "programs" | "supplies" | "authorization" | "lab" | "reminder" | "mute" | "sign-out" | "apple-watch" | "show-password" | "hide-password" | "credit-card" | "emergency-contact" | "past-visits" | "insurance" | "family" | "settings" | "volume-more" | "volume-less" | "volume-off" | "airplane" | "brightness-low" | "brightness-medium" | "brightness-high" | "hearing-impaired" | "wifi" | "chart" | "download" | "upload" | "document" | "share" | "sort" | "star" | "thumb-up" | "thumb-down" | "meal" | "mood-joy" | "mood-happy" | "mood-neutral" | "mood-unhappy" | "mood-terrible" | "sun" | "moon" | "umbrella" | "plant" | "gauge-low" | "gauge" | "gauge-high" | "chat" | "help" | "phone" | "map-signs" | "location-pin" | "mail" | "paper-airplane" | "video" | "video-off" | "microphone" | "microphone-off" | "printer" | "clock" | "media" | "skip-15-backward" | "skip-15-forward" | "sleep" | "activity" | "power" | "cloud-disconnected" | "control-solution" | "alert-triangle" | "resilience" | "empowerment" | "training" | "care" | "spending" | "saving" | "caret-down" | "data-up" | "data-down" | "alert-lightbulb" | "glucose" | "body-composition" | "tag" | "card-empty" | "card-visa" | "card-mastercard" | "card-american-express" | "card-unknown" | "card-cvc" | "arrow-swap" | "health-insights" | "headset" | "camera-ai" | "flash" | "flash-off" | "flash-auto" | "barcode" | "filter-sort" | "my-location" | "directions" | "calendar-warning" | "line-arrow-down" | "line-arrow-up" | "line-arrow-right" | "line-arrow-left" | "send" | "ai-sparkle" | "pin" | "expand" | "collapse" | "pin-slash" | "ai-sparkles" | "injection" | "thermometer";

export interface IconProps {
  /** Which icon. */
  name: IconName;
  /** "default" is the outline style; "active" is the filled style used for selected states. Sort also has "up" and "down". Default "default". */
  variant?: "default" | "active" | "up" | "down" | string;
  /** Height in px. Default 16. The card icons are wider than they are tall and scale to match. */
  size?: number;
  /** Any CSS color. By default the icon uses the surrounding text color. */
  color?: string;
  /** An accessible name. Leave it out for decorative icons next to text, which are hidden from screen readers. */
  title?: string;
  className?: string;
}

export declare function Icon(props: IconProps): React.ReactElement | null;
export declare namespace Icon {
  const names: IconName[];
  function variants(name: IconName): string[];
}

export interface FieldProps {
  /** Field label. */
  label?: React.ReactNode;
  /** Short hint under the label. */
  helper?: React.ReactNode;
  /** Inline message under the control. */
  message?: React.ReactNode;
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}

export interface TextInputProps extends FieldProps {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  type?: string;
  name?: string;
  /** "warning" or "error". Shows the message with the matching icon. */
  status?: "warning" | "error";
  /** Text such as "lbs" or "$". */
  unit?: string;
  unitPosition?: "before" | "after";
  /** An Anvil icon before the text. */
  icon?: IconName;
  disabled?: boolean;
  /** View-only: readable and copyable, with a lock icon. */
  readOnly?: boolean;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  required?: boolean;
  /** Forces a visual state for documentation. */
  state?: "hover" | "focus";
}
export declare function TextInput(props: TextInputProps): React.ReactElement;

export interface SelectOption {
  value: string;
  /** Text shown in the menu and in the control once chosen. Defaults to the value. */
  label?: string;
  /** Optional second line in the menu. */
  description?: string;
}
export interface SelectInputProps extends FieldProps {
  /** Strings, or objects with a value, label and optional description. */
  options: Array<string | SelectOption>;
  value?: string;
  defaultValue?: string;
  /** Called with the chosen value, and the option (null when cleared). */
  onChange?: (value: string, option: SelectOption | null) => void;
  /** Shown until something is chosen. Default "Select". */
  placeholder?: string;
  /** Adds a "Select" item at the top of the menu that clears the answer. Use it on optional fields. */
  optional?: boolean;
  /** Sends the value with a form, through a hidden input. */
  name?: string;
  /** "warning" or "error". Shows the message with the matching icon. */
  status?: "warning" | "error";
  disabled?: boolean;
  /** View-only: shows the answer with a lock icon and can't be changed. */
  readOnly?: boolean;
  required?: boolean;
  /** Opens the menu on first render, for documentation. */
  defaultOpen?: boolean;
  /** Accessible name when there's no visible label. */
  "aria-label"?: string;
  /** Id of an element that names the control, when the label sits outside the component. */
  "aria-labelledby"?: string;
  /** Forces a visual state for documentation. */
  state?: "hover" | "focus";
}
export declare function SelectInput(props: SelectInputProps): React.ReactElement;

export interface MarkdownTextProps {
  /** The Markdown to render. Supports # to #### headings, **bold**, *italics*, 1. and - lists, [links](url) and bare https:// links. */
  children?: string;
  /** The same as children. */
  markdown?: string;
  /** Moves heading tags down (1 makes # an h2) while keeping its look, so the page keeps one h1. */
  headingOffset?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function MarkdownText(props: MarkdownTextProps): React.ReactElement;

export interface PasswordRequirement { label: string; test?: (value: string, excludeWords?: string[]) => boolean; met?: boolean; }
export interface PasswordInputProps extends FieldProps {
  /** "sign-in" (default) or "create", which adds strength and requirements. */
  mode?: "sign-in" | "create";
  value?: string;
  defaultValue?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  name?: string;
  status?: "error";
  disabled?: boolean;
  readOnly?: boolean;
  /** Start with the password visible. */
  defaultVisible?: boolean;
  requirements?: PasswordRequirement[];
  requirementsTitle?: string;
  /** Create mode only. By default strength and requirements show on focus, on error or once there's a value. true always shows them; false always hides them. */
  showRequirements?: boolean;
  /** Words the password must not contain, such as the person's name and email. */
  excludeWords?: string[];
  state?: "hover-input" | "focus-input" | "hover-button" | "focus-button";
}
export declare function PasswordInput(props: PasswordInputProps): React.ReactElement;

export interface CheckboxProps {
  label?: React.ReactNode;
  /** Rich label content, such as text with links. */
  children?: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  name?: string;
  value?: string;
  error?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  state?: "hover" | "focus";
  id?: string;
  className?: string;
}
export declare function Checkbox(props: CheckboxProps): React.ReactElement;
export interface CheckboxGroupProps extends FieldProps {
  status?: "error";
  children: React.ReactNode;
}
export declare function CheckboxGroup(props: CheckboxGroupProps): React.ReactElement;

export interface SelectionCardProps {
  /** "radio" (default) for pick-one, "checkbox" for pick-any. */
  type?: "radio" | "checkbox";
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Custom body in place of description. */
  children?: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  name?: string;
  value?: string;
  error?: boolean;
  /** Error message shown under the card. */
  message?: React.ReactNode;
  disabled?: boolean;
  readOnly?: boolean;
  state?: "hover" | "focus";
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function SelectionCard(props: SelectionCardProps): React.ReactElement;

export interface SliderProps extends Omit<FieldProps, "message"> {
  min?: number;
  max?: number;
  step?: number;
  /** A number, or [low, high] when range is true. */
  value?: number | [number, number];
  defaultValue?: number | [number, number];
  onChange?: (value: number | [number, number]) => void;
  /** Two handles. */
  range?: boolean;
  /** "rtl" fills from the handle to the max. */
  direction?: "ltr" | "rtl";
  /** Formats the values shown and read aloud, such as v => v + " lbs". */
  formatValue?: (value: number) => string;
  showValue?: boolean;
  showRange?: boolean;
  disabled?: boolean;
  /** Accessible name when there's no visible label. */
  ariaLabel?: string;
  state?: "hover" | "focus" | "pressed";
  forcedHandle?: 0 | 1;
}
export declare function Slider(props: SliderProps): React.ReactElement;

export interface CardProps {
  eyebrow?: React.ReactNode;
  header?: React.ReactNode;
  /** Heading element for the header. Default "h3". */
  headerAs?: "h2" | "h3" | "h4" | "div";
  headerId?: string;
  /** A control on the right of the header, such as an IconButton. */
  headerAction?: React.ReactNode;
  /** hero = full-width 2:1 on top; spot or avatar = circle at the top right. */
  image?: { type?: "hero" | "spot" | "avatar"; src?: string; alt?: string; node?: React.ReactNode; icon?: IconName };
  /** Main content. */
  children?: React.ReactNode;
  /** Buttons. */
  footer?: React.ReactNode;
  footerStyle?: "default" | "filled";
  as?: "section" | "article" | "div" | "li";
  className?: string;
  style?: React.CSSProperties;
}
export declare function Card(props: CardProps): React.ReactElement;

export interface NavItemProps { label: string; href?: string; onClick?: () => void; icon?: IconName; badge?: number | boolean; current?: boolean; state?: "hover" | "focus"; }
export interface GlobalHeaderProps {
  type?: "default" | "focused" | "progress";
  /** Signed-in state. Signed out shows the logo with country and language, and hides Close/Exit. Default true. */
  loggedIn?: boolean;
  /** "native" (iOS/Android app) drops the language menu. Default "web". */
  platform?: "web" | "native";
  /** Compact mobile header after the page scrolls: smaller controls, count badges become dots, progress shows only "Step N of N". */
  scrolled?: boolean;
  /** Progress tracker value: step labels ("steps", default) or "NN% completed" ("percentage"). */
  valueType?: "steps" | "percentage";
  /** Logo height in the signed-out mobile header. Default 32 (28 scrolled). */
  mobileLogoHeight?: number;
  /** Your logo element. Defaults to the Teladoc Health logo (Anvil.Logo). */
  logo?: React.ReactNode;
  /** Accessible name of the logo link. Default "Teladoc Health home". */
  label?: string;
  nav?: NavItemProps[];
  /** Icon + label links on the right, such as Profile and Messages. */
  utilities?: NavItemProps[];
  /** Current language, shown as a tertiary button. */
  language?: string;
  onLanguage?: () => void;
  /** Country, for logged-out pages. */
  country?: string;
  onCountry?: () => void;
  cta?: { label: string; href?: string; onClick?: () => void };
  /** Mobile focused-task title. */
  title?: string;
  steps?: string[];
  /** 0-based. */
  currentStep?: number;
  /** For mobile when steps aren't listed. */
  totalSteps?: number;
  stepLabel?: string;
  /** 0 to 1. Defaults to (currentStep + 1) / steps. */
  progress?: number;
  /** null hides Back. */
  onBack?: (() => void) | null;
  backLabel?: string;
  /** null hides Close/Exit. */
  onClose?: (() => void) | null;
  closeLabel?: string;
  /** Force a layout. By default it switches at 768px of its own width. */
  layout?: "desktop" | "mobile";
  className?: string;
  style?: React.CSSProperties;
}
export declare function GlobalHeader(props: GlobalHeaderProps): React.ReactElement;
export declare function IconButton(props: { icon: IconName; label: string; href?: string; onClick?: () => void; badge?: number | boolean; current?: boolean; className?: string }): React.ReactElement;
export declare function InlineMessage(props: { status?: "error" | "warning" | "success" | "info"; id?: string; children: React.ReactNode }): React.ReactElement;

export type SpotBackground = "purple" | "purple-subdued" | "aqua" | "aqua-subdued" | "green" | "green-subdued" | "berry" | "berry-subdued" | "neutral-0" | "neutral-1" | "neutral-2" | "neutral-3" | "none";
export type HeroBackground = "purple-subdued" | "aqua-subdued" | "green-subdued" | "berry-subdued" | "neutral-0" | "neutral-1" | "neutral-2" | "neutral-3" | "none";
export interface TabItemProps {
  /** Short label under the icon, such as "Home" or "Messages". */
  label: string;
  /** An Anvil icon, shown at 20px. The current tab uses the filled (active) version. Default "home". */
  icon?: IconName;
  href?: string;
  onClick?: () => void;
  /** The tab for the page people are on. Adds aria-current="page". */
  current?: boolean;
  /** A number shows a count; true shows a dot. */
  badge?: number | boolean;
  /** Forces a visual state for documentation and prototypes. */
  state?: "hover" | "focus" | "pressed";
}
export interface GlobalFooterProps {
  /** The tabs, usually 3 to 5. */
  items: TabItemProps[];
  /** Accessible name of the nav. Default "Main". */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
/** The tab bar at the bottom of the app (Figma "Global-footer"), the same on every platform. */
export declare function GlobalFooter(props: GlobalFooterProps): React.ReactElement;
export declare function TabItem(props: TabItemProps): React.ReactElement;

export interface IllustrationProps {
  /** spot = small square or circle (72px); hero = full-width 2:1 scene. Default "spot". */
  type?: "spot" | "hero";
  /** Background color. Spot default "purple-subdued"; hero default "none". */
  background?: SpotBackground | HeroBackground;
  /** Spot: "round" (circle, default) or "fill" (square). Hero: "fill" (square corners, default) or "round" (radius-150 corners). */
  placement?: "round" | "fill";
  /** Spot size in px. Default 72. */
  size?: number;
  /** Anvil artwork name, such as "celebration" (spot) or "anytime" (hero). See Illustration.names. */
  name?: string;
  /** Any image URL, instead of name. */
  src?: string;
  /** Describe the artwork, or leave empty when it's decorative. */
  alt?: string;
  /** Inline artwork, such as an <svg>, instead of src. */
  children?: React.ReactNode;
  /** Placeholder icon shown until artwork is added. */
  icon?: IconName;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Illustration(props: IllustrationProps): React.ReactElement;
export declare namespace Illustration {
  const backgrounds: { spot: SpotBackground[]; hero: HeroBackground[] };
  const names: { spot: string[]; hero: string[] };
  function url(type: "spot" | "hero", name: string): string | undefined;
}

export interface LogoProps {
  /** "default", "care-by", "powered-by" or "pavers". Default "default". */
  layout?: "default" | "care-by" | "powered-by" | "pavers";
  /** Height in px; width follows the artwork. Default 40. */
  height?: number;
  /** Accessible name. Defaults to the layout's wording, such as "Care by Teladoc Health". */
  title?: string;
  /** Hide from screen readers, such as inside a link that already has a label. */
  decorative?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
/** The Teladoc Health logo. Its colors follow the logo-type tokens, so it turns white in dark themes. */
export declare function Logo(props: LogoProps): React.ReactElement;

export interface VisitAction { label: string; href?: string; onClick?: () => void; }
export interface VisitCardProps {
  /** Default "upcoming". */
  type?: "upcoming" | "today" | "past" | "custom";
  /** Upcoming and Today only: left bar, no date block, time pill. */
  prominent?: boolean;
  /** Eyebrow text. Defaults: the time, "Today"/"Tomorrow" when prominent, "Custom label" for custom. */
  label?: string;
  month?: string;
  day?: string;
  /** Shown on past visits. */
  year?: string;
  time?: string;
  /** The provider, such as "Dr. Ana Rivera, MD". */
  header: React.ReactNode;
  /** The care type. */
  description?: React.ReactNode;
  /** Visit type icon. Default "video"; null hides it. */
  icon?: IconName | null;
  /** Accessible name for the icon, such as "Video visit". */
  iconLabel?: string;
  canceled?: boolean;
  canceledLabel?: string;
  /** Small tertiary buttons: two at most, three for custom. */
  actions?: VisitAction[];
  /** Prominent cards: "prominent" makes the first action a full-width primary button. */
  footerStyle?: "default" | "prominent";
  /** Makes the whole card a link, with an arrow (no arrow on custom cards). */
  href?: string;
  onClick?: () => void;
  /** Shows the arrow without a link. Ignored on prominent and custom cards. */
  arrow?: boolean;
  headingAs?: "h2" | "h3" | "h4";
  as?: "article" | "li" | "div";
  className?: string;
  style?: React.CSSProperties;
}
export declare function VisitCard(props: VisitCardProps): React.ReactElement;

export interface NavListItemProps {
  label: React.ReactNode;
  eyebrow?: React.ReactNode;
  description?: React.ReactNode;
  metadata?: React.ReactNode;
  /** Custom content in place of description. */
  children?: React.ReactNode;
  /** Default "none", or "icon"/"spot" when icon/spot is set. */
  graphic?: "none" | "icon" | "spot";
  /** Icon in the 32px circle. Default "settings". */
  icon?: IconName;
  /** Spot illustration name, such as "celebration". */
  spot?: string;
  spotSrc?: string;
  spotBackground?: SpotBackground;
  /** "label" (default): graphic beside all the text. "full-width": graphic beside the label only. */
  alignment?: "label" | "full-width";
  status?: "completed" | "postponed";
  disabled?: boolean;
  /** Right arrow for items that go to another page. */
  arrow?: boolean;
  href?: string;
  onClick?: () => void;
  /** Forces a visual state for documentation. */
  state?: "hover" | "focus" | "pressed";
  className?: string;
  style?: React.CSSProperties;
}
export declare function NavListItem(props: NavListItemProps): React.ReactElement;
export interface NavListProps {
  items?: NavListItemProps[];
  /** "stack" (default) or "grid". */
  layout?: "stack" | "grid";
  /** Accessible name for the list. */
  label?: string;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function NavList(props: NavListProps): React.ReactElement;

export interface ConnectorProps {
  /** Width and height in px. Default 64. */
  size?: number;
  /** Force the light or dark artwork. By default it follows the page theme. */
  mode?: "light" | "dark";
  /** Accessible name. Without it the mark is decorative. */
  title?: string;
  className?: string;
  style?: React.CSSProperties;
}
/** The Teladoc Health connector brand mark. */
export declare function Connector(props: ConnectorProps): React.ReactElement;

// ---------- Data visualization ----------

/** A dataset color: 1–12 picks data-viz-data-data-N (base, hover, subdued), "null" the gray. */
export type ChartColor = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | "null";
export type ChartShape = "circle" | "square" | "triangle" | "inverted-triangle";
export interface ChartSeries {
  label: string;
  values: (number | null)[];
  /** Default: datasets 2, 4, 1, 8 in order. */
  color?: ChartColor;
  /** Line charts. Default: circle, square, triangle, inverted triangle in order. */
  shape?: ChartShape;
}
export interface ChartCategory { label: string; sublabel?: string; }
export interface ChartEmptyState {
  /** "zero" (default, "No data yet") or "unavailable" ("Data unavailable"). */
  status?: "zero" | "unavailable";
  title?: string;
  description?: string;
}
interface ChartBaseProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  titleAlign?: "left" | "center";
  /** Heading level of the title. Default "h3". */
  titleAs?: "h2" | "h3" | "h4";
  /** X-axis labels, such as days. A second row goes in sublabel. */
  categories?: (string | ChartCategory)[];
  /** Tooltip x-values when they differ from the axis labels, such as full dates. */
  tooltipLabels?: string[];
  /** Unit shown after values, such as "lbs". */
  unit?: string;
  formatValue?: (value: number) => string;
  formatY?: (tick: number) => string;
  /** Top of the y-axis. Default: a round number above the data and goal. */
  yMax?: number;
  yStep?: number;
  /** Y-axis labels on the "right" (default), "left", or "none". */
  yAxis?: "right" | "left" | "none";
  /** Plot height in px. Default 200 (160 for line charts). */
  height?: number;
  /** Horizontal gridlines. Default true. */
  gridlines?: boolean;
  /** A target value, or [low, high] for a goal range. */
  goal?: number | [number, number];
  /** The goal pill text, or false to hide it. Default "Goal". */
  goalLabel?: string | false;
  goalPosition?: "right" | "left";
  /** Show the legend. Default: on with more than one dataset or a goal. */
  legend?: boolean;
  /** Shows a ghost chart with the empty message. Also shown when there is no data. */
  empty?: ChartEmptyState;
  /** Highlights a column and shows its tooltip, for documentation and prototypes. */
  activeIndex?: number;
  /** Accessible name when there is no title. */
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}
export interface BarChartProps extends ChartBaseProps {
  /** One dataset: numbers, or { x, x2, value }. */
  data?: (number | { x?: string; x2?: string; value: number })[];
  /** Up to four datasets, side by side in each column. */
  series?: ChartSeries[];
  /** One-dataset color. Default 2 (berry). */
  color?: ChartColor;
  seriesLabel?: string;
  verticalGridlines?: boolean;
  /** false turns off the overlay tooltip. */
  tooltip?: boolean;
}
/** Bar chart: compares values across categories, with an optional goal line or range. */
export declare function BarChart(props: BarChartProps): React.ReactElement;

export interface FloatingColumnsProps extends ChartBaseProps {
  /** One range per column, such as a day's low and high. More than 12 columns become thin pills.
   *  Segmented: give each column `segments` instead, such as the times someone was in bed. */
  data?: ({ x?: string; x2?: string; low: number; high: number } | { x?: string; x2?: string; segments: [number, number][]; value?: number; note?: string })[];
  /** Default 2 (berry) for ranges, 1 (aqua) for segments. */
  color?: ChartColor;
  seriesLabel?: string;
  /** Ranges: true/false for the overlay tooltip. Segmented: "inline" (default), "overlay" or false. */
  tooltip?: boolean | "inline" | "overlay";
  /** Segmented: the light track behind every column, such as [bedtime window start, end]. Default: the data's range. */
  track?: [number, number];
  /** Segmented: "duration" shows hours as "3 hrs 45 min" in the tooltip. */
  valueFormat?: "duration";
  /** Segmented: a line under the value in the tooltip, such as "In bed". */
  note?: string;
  /** Segmented: shown in the inline tooltip's place until someone explores the chart. */
  summary?: ChartSummaryProps;
  verticalGridlines?: boolean;
}
/** Floating columns: a range per category, such as daily low and high heart rate. */
export declare function FloatingColumns(props: FloatingColumnsProps): React.ReactElement;

export interface LineChartProps extends ChartBaseProps {
  data?: (number | null | { x?: string; value: number | null })[];
  /** Up to four lines. */
  series?: ChartSeries[];
  color?: ChartColor;
  seriesLabel?: string;
  /** "linear" (default) or "curved". */
  curve?: "linear" | "curved";
  /** Show data points. Default true. */
  nodes?: boolean;
  /** Vertical gridlines. Default true. */
  verticalGridlines?: boolean;
  /** "inline" (default) above the plot, "overlay" over it, or false. */
  tooltip?: "inline" | "overlay" | false;
  /** Shown in the inline tooltip's place until someone explores the chart. */
  summary?: ChartSummaryProps;
}
/** Line chart: trends over time, up to four lines. */
export declare function LineChart(props: LineChartProps): React.ReactElement;

export interface RadialChartProps {
  /** "small": 48px with a fraction such as "3/4" in the middle, for tight spaces. Default "default". */
  variant?: "default" | "small";
  /** Colors the arc by meaning instead of dataset: stroke-status-critical, -warning or -success. */
  status?: "critical" | "warning" | "success";
  /** 0–100. Or pass value and max. */
  percent?: number;
  value?: number | string;
  max?: number;
  /** Text in the middle. Defaults to value, or the percent. */
  display?: string;
  unit?: string;
  value2?: string | number;
  unit2?: string;
  /** Default 2 (berry). */
  color?: ChartColor;
  /** Diameter in px. Default 140 (48 for small). */
  size?: number;
  thickness?: number;
  showValue?: boolean;
  title?: string;
  ariaLabel?: string;
  empty?: ChartEmptyState;
  className?: string;
  style?: React.CSSProperties;
}
/** Radial chart: a donut showing progress toward a whole. */
export declare function RadialChart(props: RadialChartProps): React.ReactElement;

export interface ChartTooltipValue { value: React.ReactNode; unit?: string; label?: string; color?: ChartColor; shape?: ChartShape; }
export interface ChartTooltipProps {
  /** "overlay" (default, dark, with a beak) or "inline" (light, above the chart). */
  variant?: "overlay" | "inline";
  /** The x-value, such as a date. */
  x?: React.ReactNode;
  /** One value, two (compound), a range, or up to four labeled datasets. */
  values: ChartTooltipValue[];
  /** Join two values with a dash. */
  range?: boolean;
  supplemental?: React.ReactNode;
  beak?: "top" | "right" | "bottom" | "left" | "none";
  beakAlign?: "center" | "leading" | "trailing";
  className?: string;
  style?: React.CSSProperties;
}
export declare function ChartTooltip(props: ChartTooltipProps): React.ReactElement;

export interface ChartSummaryProps { value: React.ReactNode; unit?: string; value2?: React.ReactNode; unit2?: string; range?: boolean; label?: string; className?: string; style?: React.CSSProperties; }
/** The chart summary shown above a line chart until it's explored: a total, average or range. */
export declare function ChartSummary(props: ChartSummaryProps): React.ReactElement;

export interface ChartLegendItem { label: string; color?: ChartColor; shape?: ChartShape; type?: "data" | "goal-line" | "goal-range"; }
export interface ChartLegendProps { items: ChartLegendItem[]; goal?: "line" | "range" | false; goalLabel?: string; label?: string; className?: string; style?: React.CSSProperties; }
export declare function ChartLegend(props: ChartLegendProps): React.ReactElement;

export interface ChartTitleProps { title: React.ReactNode; subtitle?: React.ReactNode; align?: "left" | "center"; as?: "h2" | "h3" | "h4"; id?: string; className?: string; style?: React.CSSProperties; }
export declare function ChartTitle(props: ChartTitleProps): React.ReactElement;

export interface ChartEmptyProps extends ChartEmptyState { chart?: "bar" | "line" | "radial"; className?: string; style?: React.CSSProperties; }
/** A ghost chart with a message, for zero data or data that couldn't load. */
export declare function ChartEmpty(props: ChartEmptyProps): React.ReactElement;

export declare function DataPoint(props: { shape?: ChartShape; color?: ChartColor; size?: number; active?: boolean }): React.ReactElement;
