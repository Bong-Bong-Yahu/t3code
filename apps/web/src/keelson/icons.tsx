// Keelson's icon set. Every name the app imports from "lucide-react" is drawn here with Phosphor
// (the Style 3 glyph set). tsconfig.json and vite.config.ts point "lucide-react" at this file, so
// no call site changes and an upstream icon edit still rebases cleanly. Add a line for any new name.
import * as Phosphor from "@phosphor-icons/react";
import type { ComponentType, ReactNode, SVGProps } from "react";

export type LucideProps = SVGProps<SVGSVGElement> & {
  size?: number | string | undefined;
  strokeWidth?: number | string | undefined;
  absoluteStrokeWidth?: boolean | undefined;
};

export type LucideIcon = (props: LucideProps) => ReactNode;

function draw(Glyph: ComponentType<Phosphor.IconProps>): LucideIcon {
  return function KeelsonIcon({
    strokeWidth: _strokeWidth,
    absoluteStrokeWidth: _absolute,
    ...props
  }) {
    return <Glyph weight="regular" {...(props as Phosphor.IconProps)} />;
  };
}

export const CheckIcon = draw(Phosphor.Check);
export const ChevronDownIcon = draw(Phosphor.CaretDown);
export const XIcon = draw(Phosphor.X);
export const PlusIcon = draw(Phosphor.Plus);
export const ChevronRightIcon = draw(Phosphor.CaretRight);
export const ExternalLinkIcon = draw(Phosphor.ArrowSquareOut);
export const TriangleAlertIcon = draw(Phosphor.Warning);
export const MessageSquareIcon = draw(Phosphor.ChatText);
export const CopyIcon = draw(Phosphor.Copy);
export const CircleAlertIcon = draw(Phosphor.WarningCircle);
export const SearchIcon = draw(Phosphor.MagnifyingGlass);
export const CircleCheckIcon = draw(Phosphor.CheckCircle);
export const ArrowRightIcon = draw(Phosphor.ArrowRight);
export const FolderIcon = draw(Phosphor.Folder);
export const Trash2Icon = draw(Phosphor.Trash);
export const GitBranchIcon = draw(Phosphor.GitBranch);
export const EyeIcon = draw(Phosphor.Eye);
export const InfoIcon = draw(Phosphor.Info);
export const ChevronUpIcon = draw(Phosphor.CaretUp);
export const DownloadIcon = draw(Phosphor.Download);
export const PencilIcon = draw(Phosphor.Pencil);
export const PlayIcon = draw(Phosphor.Play);
export const MinusIcon = draw(Phosphor.Minus);
export const BotIcon = draw(Phosphor.Robot);
export const TerminalIcon = draw(Phosphor.Terminal);
export const LayersIcon = draw(Phosphor.Stack);
export const ArrowLeftIcon = draw(Phosphor.ArrowLeft);
export const MessagesSquareIcon = draw(Phosphor.ChatsCircle);
export const FolderGit2Icon = draw(Phosphor.FolderSimple);
export const SquareIcon = draw(Phosphor.Square);
export const ArrowUpRightIcon = draw(Phosphor.ArrowUpRight);
export const GlobeIcon = draw(Phosphor.Globe);
export const RotateCcwIcon = draw(Phosphor.ArrowCounterClockwise);
export const SettingsIcon = draw(Phosphor.Gear);
export const PinOffIcon = draw(Phosphor.PushPinSlash);
export const RefreshCwIcon = draw(Phosphor.ArrowsClockwise);
export const CircleDotIcon = draw(Phosphor.Record);
export const EllipsisIcon = draw(Phosphor.DotsThree);
export const StarIcon = draw(Phosphor.Star);
export const LinkIcon = draw(Phosphor.Link);
export const MonitorIcon = draw(Phosphor.Monitor);
export const PinIcon = draw(Phosphor.PushPin);
export const WorkflowIcon = draw(Phosphor.FlowArrow);
export const ArrowUpIcon = draw(Phosphor.ArrowUp);
export const ClockIcon = draw(Phosphor.Clock);
export const ChevronsUpDownIcon = draw(Phosphor.CaretUpDown);
export const LockIcon = draw(Phosphor.Lock);
export const QuoteIcon = draw(Phosphor.Quotes);
export const CircleDashedIcon = draw(Phosphor.CircleDashed);
export const ChevronLeftIcon = draw(Phosphor.CaretLeft);
export const X = draw(Phosphor.X);
export const ImageIcon = draw(Phosphor.Image);
export const FolderPlusIcon = draw(Phosphor.FolderPlus);
export const SquarePenIcon = draw(Phosphor.PencilSimple);
export const MessageSquarePlusIcon = draw(Phosphor.ChatCircle);
export const MessageCircleIcon = draw(Phosphor.ChatCircle);
export const Minimize2Icon = draw(Phosphor.ArrowsIn);
export const TagIcon = draw(Phosphor.Tag);
export const ArrowDownIcon = draw(Phosphor.ArrowDown);
export const MoonIcon = draw(Phosphor.Moon);
export const ServerIcon = draw(Phosphor.HardDrives);
export const FileDiffIcon = draw(Phosphor.GitDiff);
export const FileIcon = draw(Phosphor.File);
export const PaperclipIcon = draw(Phosphor.Paperclip);
export const MicIcon = draw(Phosphor.Microphone);
export const GaugeIcon = draw(Phosphor.Gauge);
export const Undo2Icon = draw(Phosphor.ArrowUUpLeft);
export const PanelRightIcon = draw(Phosphor.SidebarSimple);
export const CalendarClockIcon = draw(Phosphor.CalendarDots);
export const EyeOffIcon = draw(Phosphor.EyeSlash);
export const KeyRoundIcon = draw(Phosphor.Key);
export const SmartphoneIcon = draw(Phosphor.DeviceMobile);
export const HammerIcon = draw(Phosphor.Hammer);
export const PenLineIcon = draw(Phosphor.PencilLine);
export const UsersIcon = draw(Phosphor.Users);
export const ArrowDownUpIcon = draw(Phosphor.ArrowsDownUp);
export const AlertTriangleIcon = draw(Phosphor.Warning);
export const FolderGitIcon = draw(Phosphor.FolderSimple);
export const Code2Icon = draw(Phosphor.Code);
export const PaletteIcon = draw(Phosphor.Palette);
export const PlugIcon = draw(Phosphor.Plug);
export const UserPlusIcon = draw(Phosphor.UserPlus);
export const SunIcon = draw(Phosphor.Sun);
export const ListTreeIcon = draw(Phosphor.TreeStructure);
export const MonitorUpIcon = draw(Phosphor.Monitor);
export const Settings2Icon = draw(Phosphor.Sliders);
export const ChevronsDownUpIcon = draw(Phosphor.ArrowsInLineVertical);
export const LaptopIcon = draw(Phosphor.Laptop);
export const WrenchIcon = draw(Phosphor.Wrench);
export const Smartphone = draw(Phosphor.DeviceMobile);
export const Plus = draw(Phosphor.Plus);
export const Volume2Icon = draw(Phosphor.SpeakerHigh);
export const MessageCircleQuestionIcon = draw(Phosphor.ChatCircleDots);
export const UserRoundIcon = draw(Phosphor.UserCircle);
export const Maximize2Icon = draw(Phosphor.ArrowsOut);
export const PauseIcon = draw(Phosphor.Pause);
export const CircleXIcon = draw(Phosphor.XCircle);
export const GripVerticalIcon = draw(Phosphor.DotsSixVertical);
export const GitForkIcon = draw(Phosphor.GitFork);
export const MoreHorizontalIcon = draw(Phosphor.DotsThree);
export const UnplugIcon = draw(Phosphor.Plug);
export const RotateCwIcon = draw(Phosphor.ArrowClockwise);
export const MoreVertical = draw(Phosphor.DotsThreeVertical);
export const ChartNoAxesColumnIcon = draw(Phosphor.ChartBar);
export const ArchiveIcon = draw(Phosphor.Archive);
export const FolderTreeIcon = draw(Phosphor.FolderSimple);
export const BuildingIcon = draw(Phosphor.Building);
export const BookmarkIcon = draw(Phosphor.Bookmark);
export const ShieldQuestionIcon = draw(Phosphor.ShieldWarning);
export const Square = draw(Phosphor.Square);
export const MousePointerClickIcon = draw(Phosphor.CursorClick);
export const EraserIcon = draw(Phosphor.Eraser);
export const ZapIcon = draw(Phosphor.Lightning);
export const TypeIcon = draw(Phosphor.TextAa);
export const WrapTextIcon = draw(Phosphor.TextAlignLeft);
export const ShieldCheckIcon = draw(Phosphor.ShieldCheck);
export const CircleIcon = draw(Phosphor.Circle);
export const PaintbrushIcon = draw(Phosphor.PaintBrush);
export const AlarmClockIcon = draw(Phosphor.Alarm);
export const PictureInPicture2 = draw(Phosphor.PictureInPicture);
export const FolderOpenIcon = draw(Phosphor.FolderOpen);
export const ListFilterIcon = draw(Phosphor.FunnelSimple);
export const Plug2Icon = draw(Phosphor.Plug);
export const CircleSlashIcon = draw(Phosphor.Prohibit);
export const FlaskConicalIcon = draw(Phosphor.Flask);
export const FileCode2Icon = draw(Phosphor.FileCode);
export const CpuIcon = draw(Phosphor.Cpu);
export const ScaleIcon = draw(Phosphor.Scales);
export const FileTextIcon = draw(Phosphor.FileText);
export const MailIcon = draw(Phosphor.Envelope);
export const AppWindowIcon = draw(Phosphor.AppWindow);
export const BugIcon = draw(Phosphor.Bug);
export const CornerLeftUpIcon = draw(Phosphor.ArrowBendLeftUp);
export const MessageSquareDashedIcon = draw(Phosphor.ChatTeardropDots);
export const CableIcon = draw(Phosphor.PlugsConnected);
export const UngroupIcon = draw(Phosphor.SquaresFour);
export const SquareArrowOutUpRightIcon = draw(Phosphor.ArrowSquareOut);
export const Columns2Icon = draw(Phosphor.Columns);
export const FlaskConicalOffIcon = draw(Phosphor.Flask);
export const PilcrowIcon = draw(Phosphor.Paragraph);
export const Rows3Icon = draw(Phosphor.Rows);
export const TextWrapIcon = draw(Phosphor.TextAlignLeft);
export const CloudIcon = draw(Phosphor.Cloud);
export const HistoryIcon = draw(Phosphor.ClockCounterClockwise);
export const ChevronDown = draw(Phosphor.CaretDown);
export const ChevronLeft = draw(Phosphor.CaretLeft);
export const Globe2 = draw(Phosphor.Globe);
export const TerminalSquare = draw(Phosphor.TerminalWindow);
export const CircleArrowUpIcon = draw(Phosphor.ArrowCircleUp);
export const Trash2 = draw(Phosphor.Trash);
export const ReplyIcon = draw(Phosphor.ArrowBendUpLeft);
export const PackageIcon = draw(Phosphor.Package);
export const TextIcon = draw(Phosphor.TextT);
export const UserIcon = draw(Phosphor.User);
export const Clock3Icon = draw(Phosphor.Clock);
export const CircleStopIcon = draw(Phosphor.StopCircle);
export const SlidersHorizontalIcon = draw(Phosphor.SlidersHorizontal);
export const ArrowRightLeftIcon = draw(Phosphor.ArrowsLeftRight);
export const Camera = draw(Phosphor.Camera);
export const RotateCcw = draw(Phosphor.ArrowCounterClockwise);
export const Check = draw(Phosphor.Check);
export const Minus = draw(Phosphor.Minus);
export const CircleAlert = draw(Phosphor.WarningCircle);
export const Table2Icon = draw(Phosphor.Table);
export const LoaderCircleIcon = draw(Phosphor.CircleNotch);
export const MaximizeIcon = draw(Phosphor.ArrowsOutSimple);
export const Link2Icon = draw(Phosphor.Link);
export const CalendarArrowDownIcon = draw(Phosphor.CalendarDots);
export const UserCheckIcon = draw(Phosphor.UserCheck);
export const TicketIcon = draw(Phosphor.Ticket);
export const ListChecksIcon = draw(Phosphor.ListChecks);
export const ScrollTextIcon = draw(Phosphor.Scroll);
export const GitCommitHorizontalIcon = draw(Phosphor.GitCommit);
export const ChevronsLeftRightEllipsisIcon = draw(Phosphor.DotsThreeOutline);
export const HardDriveIcon = draw(Phosphor.HardDrive);
export const LanguagesIcon = draw(Phosphor.Translate);
export const PanelsTopLeftIcon = draw(Phosphor.Layout);
export const AlarmClockOffIcon = draw(Phosphor.BellSlash);
export const Link2 = draw(Phosphor.Link);
export const Unlink2 = draw(Phosphor.LinkBreak);
export const FileSpreadsheetIcon = draw(Phosphor.FileXls);
export const LightbulbIcon = draw(Phosphor.Lightbulb);
export const MessageSquareWarningIcon = draw(Phosphor.ChatTeardropText);
export const OctagonAlertIcon = draw(Phosphor.WarningOctagon);
export const PresentationIcon = draw(Phosphor.Presentation);
export const FileSearchIcon = draw(Phosphor.FileMagnifyingGlass);
export const TextSearchIcon = draw(Phosphor.MagnifyingGlass);
export const ClipboardCopyIcon = draw(Phosphor.Clipboard);
export const HashIcon = draw(Phosphor.Hash);
export const MailOpenIcon = draw(Phosphor.EnvelopeOpen);
export const SquareArrowDownLeftIcon = draw(Phosphor.ArrowSquareIn);
export const TimerIcon = draw(Phosphor.Timer);
export const CalendarIcon = draw(Phosphor.Calendar);
export const CloudDownloadIcon = draw(Phosphor.CloudArrowDown);
export const CloudUploadIcon = draw(Phosphor.CloudArrowUp);
export const GitBranchPlusIcon = draw(Phosphor.GitBranch);
export const GitCommitIcon = draw(Phosphor.GitCommit);
export const FolderCodeIcon = draw(Phosphor.FolderSimple);
export const Bot = draw(Phosphor.Robot);
export const ChevronRight = draw(Phosphor.CaretRight);
export const FileDiff = draw(Phosphor.GitDiff);
export const Files = draw(Phosphor.Files);
export const MessagesSquare = draw(Phosphor.ChatsCircle);
export const VolumeOffIcon = draw(Phosphor.SpeakerSlash);
export const SquareSplitHorizontal = draw(Phosphor.SquareSplitHorizontal);
export const SquareSplitVertical = draw(Phosphor.SquareSplitVertical);
export const BlocksIcon = draw(Phosphor.Cube);
export const CornerUpRightIcon = draw(Phosphor.ArrowBendUpRight);
export const ListPlusIcon = draw(Phosphor.ListPlus);
export const MoveUpRightIcon = draw(Phosphor.ArrowUpRight);
export const CodeIcon = draw(Phosphor.Code);
export const PanelBottomIcon = draw(Phosphor.SidebarSimple);
export const SquareMenuIcon = draw(Phosphor.List);
export const ArrowUpLeftIcon = draw(Phosphor.ArrowUpLeft);
export const TargetIcon = draw(Phosphor.Target);
export const FolderXIcon = draw(Phosphor.FolderMinus);
export const ShieldIcon = draw(Phosphor.Shield);
export const BrainIcon = draw(Phosphor.Brain);
export const ListTodoIcon = draw(Phosphor.ListChecks);
export const Redo2Icon = draw(Phosphor.ArrowUUpRight);
export const ShieldOffIcon = draw(Phosphor.ShieldSlash);
export const WifiOffIcon = draw(Phosphor.WifiSlash);
export const CheckCircle2Icon = draw(Phosphor.CheckCircle);
export const LogInIcon = draw(Phosphor.SignIn);
export const MonitorSmartphoneIcon = draw(Phosphor.Devices);
export const FilmIcon = draw(Phosphor.FilmStrip);
export const Home = draw(Phosphor.House);
export const Keyboard = draw(Phosphor.Keyboard);
export const Box = draw(Phosphor.Cube);
export const Maximize = draw(Phosphor.ArrowsOutSimple);
export const MoreHorizontal = draw(Phosphor.DotsThree);
export const Power = draw(Phosphor.Power);
export const SlidersHorizontal = draw(Phosphor.SlidersHorizontal);
export const Type = draw(Phosphor.TextAa);
export const ArrowUpRight = draw(Phosphor.ArrowUpRight);
export const Play = draw(Phosphor.Play);
export const MessageCircle = draw(Phosphor.ChatCircle);
export const FolderClosedIcon = draw(Phosphor.Folder);
export const HeadphonesIcon = draw(Phosphor.Headphones);
export const FolderTree = draw(Phosphor.FolderSimple);
export const ScanIcon = draw(Phosphor.Scan);
export const Link2OffIcon = draw(Phosphor.LinkBreak);
export const AtSignIcon = draw(Phosphor.At);
export const FingerprintPatternIcon = draw(Phosphor.Fingerprint);
export const FolderSearchIcon = draw(Phosphor.FolderSimple);
export const MousePointer2 = draw(Phosphor.Cursor);
export const ArrowLeft = draw(Phosphor.ArrowLeft);
export const ArrowRight = draw(Phosphor.ArrowRight);
export const ExternalLink = draw(Phosphor.ArrowSquareOut);
export const MousePointerClick = draw(Phosphor.CursorClick);
export const Globe = draw(Phosphor.Globe);
export const History = draw(Phosphor.ClockCounterClockwise);
export const RadioTower = draw(Phosphor.Broadcast);
export const BookOpenIcon = draw(Phosphor.BookOpen);
export const MessageSquareOffIcon = draw(Phosphor.ChatCircleSlash);
export const SendIcon = draw(Phosphor.PaperPlaneTilt);
export const SmilePlusIcon = draw(Phosphor.Smiley);
export const XCircleIcon = draw(Phosphor.XCircle);
export const GitMergeIcon = draw(Phosphor.GitMerge);
export const GitPullRequestArrowIcon = draw(Phosphor.GitPullRequest);
export const GitPullRequestClosedIcon = draw(Phosphor.GitPullRequest);
export const GitPullRequestDraftIcon = draw(Phosphor.GitPullRequest);
export const Unlink2Icon = draw(Phosphor.LinkBreak);
export const CalendarArrowUpIcon = draw(Phosphor.CalendarDots);
export const UserLockIcon = draw(Phosphor.UserCircle);
export const OctagonXIcon = draw(Phosphor.XCircle);
export const UserRoundXIcon = draw(Phosphor.UserMinus);
export const ArchiveX = draw(Phosphor.Archive);
export const CheckCheckIcon = draw(Phosphor.Checks);
export const QrCodeIcon = draw(Phosphor.QrCode);
export const ArrowUpDownIcon = draw(Phosphor.ArrowsDownUp);
export const CircleHelpIcon = draw(Phosphor.Question);
export const UnfoldVerticalIcon = draw(Phosphor.ArrowsOutLineVertical);
export const FoldVerticalIcon = draw(Phosphor.ArrowsInLineVertical);
export const ClockAlertIcon = draw(Phosphor.Clock);
export const FileJsonIcon = draw(Phosphor.FileCode);
export const CloudOffIcon = draw(Phosphor.CloudSlash);
export const ArrowUpCircleIcon = draw(Phosphor.ArrowCircleUp);
export const LockOpenIcon = draw(Phosphor.LockOpen);
export const ActivityIcon = draw(Phosphor.Pulse);
export const BatteryIcon = draw(Phosphor.BatteryFull);
export const DatabaseIcon = draw(Phosphor.Database);
export const MemoryStickIcon = draw(Phosphor.HardDrive);
export const RouteIcon = draw(Phosphor.Path);
export const InboxIcon = draw(Phosphor.Tray);
export const MessageSquareTextIcon = draw(Phosphor.ChatText);
export const KeyboardIcon = draw(Phosphor.Keyboard);
export const ShuffleIcon = draw(Phosphor.Shuffle);
export const SquareDashedIcon = draw(Phosphor.Square);
export const VolumeXIcon = draw(Phosphor.SpeakerX);
export const MousePointer2Icon = draw(Phosphor.Cursor);
export const PackagePlusIcon = draw(Phosphor.Package);
export const UploadIcon = draw(Phosphor.Upload);
export const AudioLinesIcon = draw(Phosphor.Waveform);
export const MicOffIcon = draw(Phosphor.MicrophoneSlash);
export const CircleDotDashedIcon = draw(Phosphor.CircleDashed);
export const PanelLeftCloseIcon = draw(Phosphor.SidebarSimple);
export const PanelLeftIcon = draw(Phosphor.SidebarSimple);
export const TrendingDownIcon = draw(Phosphor.TrendDown);
export const TrendingUpIcon = draw(Phosphor.TrendUp);
export const HourglassIcon = draw(Phosphor.Hourglass);

/** Every icon by its Lucide base name (no "Icon" suffix), for the project icon picker. */
export const icons: Record<string, LucideIcon> = {
  Check: Check,
  ChevronDown: ChevronDown,
  X: X,
  Plus: Plus,
  ChevronRight: ChevronRight,
  ExternalLink: ExternalLink,
  TriangleAlert: TriangleAlertIcon,
  MessageSquare: MessageSquareIcon,
  Copy: CopyIcon,
  CircleAlert: CircleAlert,
  Search: SearchIcon,
  CircleCheck: CircleCheckIcon,
  ArrowRight: ArrowRight,
  Folder: FolderIcon,
  Trash2: Trash2,
  GitBranch: GitBranchIcon,
  Eye: EyeIcon,
  Info: InfoIcon,
  ChevronUp: ChevronUpIcon,
  Download: DownloadIcon,
  Pencil: PencilIcon,
  Play: Play,
  Minus: Minus,
  Bot: Bot,
  Terminal: TerminalIcon,
  Layers: LayersIcon,
  ArrowLeft: ArrowLeft,
  MessagesSquare: MessagesSquare,
  FolderGit2: FolderGit2Icon,
  Square: Square,
  ArrowUpRight: ArrowUpRight,
  Globe: Globe,
  RotateCcw: RotateCcw,
  Settings: SettingsIcon,
  PinOff: PinOffIcon,
  RefreshCw: RefreshCwIcon,
  CircleDot: CircleDotIcon,
  Ellipsis: EllipsisIcon,
  Star: StarIcon,
  Link: LinkIcon,
  Monitor: MonitorIcon,
  Pin: PinIcon,
  Workflow: WorkflowIcon,
  ArrowUp: ArrowUpIcon,
  Clock: ClockIcon,
  ChevronsUpDown: ChevronsUpDownIcon,
  Lock: LockIcon,
  Quote: QuoteIcon,
  CircleDashed: CircleDashedIcon,
  ChevronLeft: ChevronLeft,
  Image: ImageIcon,
  FolderPlus: FolderPlusIcon,
  SquarePen: SquarePenIcon,
  MessageSquarePlus: MessageSquarePlusIcon,
  MessageCircle: MessageCircle,
  Minimize2: Minimize2Icon,
  Tag: TagIcon,
  ArrowDown: ArrowDownIcon,
  Moon: MoonIcon,
  Server: ServerIcon,
  FileDiff: FileDiff,
  File: FileIcon,
  Paperclip: PaperclipIcon,
  Mic: MicIcon,
  Gauge: GaugeIcon,
  Undo2: Undo2Icon,
  PanelRight: PanelRightIcon,
  CalendarClock: CalendarClockIcon,
  EyeOff: EyeOffIcon,
  KeyRound: KeyRoundIcon,
  Smartphone: Smartphone,
  Hammer: HammerIcon,
  PenLine: PenLineIcon,
  Users: UsersIcon,
  ArrowDownUp: ArrowDownUpIcon,
  AlertTriangle: AlertTriangleIcon,
  FolderGit: FolderGitIcon,
  Code2: Code2Icon,
  Palette: PaletteIcon,
  Plug: PlugIcon,
  UserPlus: UserPlusIcon,
  Sun: SunIcon,
  ListTree: ListTreeIcon,
  MonitorUp: MonitorUpIcon,
  Settings2: Settings2Icon,
  ChevronsDownUp: ChevronsDownUpIcon,
  Laptop: LaptopIcon,
  Wrench: WrenchIcon,
  Volume2: Volume2Icon,
  MessageCircleQuestion: MessageCircleQuestionIcon,
  UserRound: UserRoundIcon,
  Maximize2: Maximize2Icon,
  Pause: PauseIcon,
  CircleX: CircleXIcon,
  GripVertical: GripVerticalIcon,
  GitFork: GitForkIcon,
  MoreHorizontal: MoreHorizontal,
  Unplug: UnplugIcon,
  RotateCw: RotateCwIcon,
  MoreVertical: MoreVertical,
  ChartNoAxesColumn: ChartNoAxesColumnIcon,
  Archive: ArchiveIcon,
  FolderTree: FolderTree,
  Building: BuildingIcon,
  Bookmark: BookmarkIcon,
  ShieldQuestion: ShieldQuestionIcon,
  MousePointerClick: MousePointerClick,
  Eraser: EraserIcon,
  Zap: ZapIcon,
  Type: Type,
  WrapText: WrapTextIcon,
  ShieldCheck: ShieldCheckIcon,
  Circle: CircleIcon,
  Paintbrush: PaintbrushIcon,
  AlarmClock: AlarmClockIcon,
  PictureInPicture2: PictureInPicture2,
  FolderOpen: FolderOpenIcon,
  ListFilter: ListFilterIcon,
  Plug2: Plug2Icon,
  CircleSlash: CircleSlashIcon,
  FlaskConical: FlaskConicalIcon,
  FileCode2: FileCode2Icon,
  Cpu: CpuIcon,
  Scale: ScaleIcon,
  FileText: FileTextIcon,
  Mail: MailIcon,
  AppWindow: AppWindowIcon,
  Bug: BugIcon,
  CornerLeftUp: CornerLeftUpIcon,
  MessageSquareDashed: MessageSquareDashedIcon,
  Cable: CableIcon,
  Ungroup: UngroupIcon,
  SquareArrowOutUpRight: SquareArrowOutUpRightIcon,
  Columns2: Columns2Icon,
  FlaskConicalOff: FlaskConicalOffIcon,
  Pilcrow: PilcrowIcon,
  Rows3: Rows3Icon,
  TextWrap: TextWrapIcon,
  Cloud: CloudIcon,
  History: History,
  Globe2: Globe2,
  TerminalSquare: TerminalSquare,
  CircleArrowUp: CircleArrowUpIcon,
  Reply: ReplyIcon,
  Package: PackageIcon,
  Text: TextIcon,
  User: UserIcon,
  Clock3: Clock3Icon,
  CircleStop: CircleStopIcon,
  SlidersHorizontal: SlidersHorizontal,
  ArrowRightLeft: ArrowRightLeftIcon,
  Camera: Camera,
  Table2: Table2Icon,
  LoaderCircle: LoaderCircleIcon,
  Maximize: Maximize,
  Link2: Link2,
  CalendarArrowDown: CalendarArrowDownIcon,
  UserCheck: UserCheckIcon,
  Ticket: TicketIcon,
  ListChecks: ListChecksIcon,
  ScrollText: ScrollTextIcon,
  GitCommitHorizontal: GitCommitHorizontalIcon,
  ChevronsLeftRightEllipsis: ChevronsLeftRightEllipsisIcon,
  HardDrive: HardDriveIcon,
  Languages: LanguagesIcon,
  PanelsTopLeft: PanelsTopLeftIcon,
  AlarmClockOff: AlarmClockOffIcon,
  Unlink2: Unlink2Icon,
  FileSpreadsheet: FileSpreadsheetIcon,
  Lightbulb: LightbulbIcon,
  MessageSquareWarning: MessageSquareWarningIcon,
  OctagonAlert: OctagonAlertIcon,
  Presentation: PresentationIcon,
  FileSearch: FileSearchIcon,
  TextSearch: TextSearchIcon,
  ClipboardCopy: ClipboardCopyIcon,
  Hash: HashIcon,
  MailOpen: MailOpenIcon,
  SquareArrowDownLeft: SquareArrowDownLeftIcon,
  Timer: TimerIcon,
  Calendar: CalendarIcon,
  CloudDownload: CloudDownloadIcon,
  CloudUpload: CloudUploadIcon,
  GitBranchPlus: GitBranchPlusIcon,
  GitCommit: GitCommitIcon,
  FolderCode: FolderCodeIcon,
  Files: Files,
  VolumeOff: VolumeOffIcon,
  SquareSplitHorizontal: SquareSplitHorizontal,
  SquareSplitVertical: SquareSplitVertical,
  Blocks: BlocksIcon,
  CornerUpRight: CornerUpRightIcon,
  ListPlus: ListPlusIcon,
  MoveUpRight: MoveUpRightIcon,
  Code: CodeIcon,
  PanelBottom: PanelBottomIcon,
  SquareMenu: SquareMenuIcon,
  ArrowUpLeft: ArrowUpLeftIcon,
  Target: TargetIcon,
  FolderX: FolderXIcon,
  Shield: ShieldIcon,
  Brain: BrainIcon,
  ListTodo: ListTodoIcon,
  Redo2: Redo2Icon,
  ShieldOff: ShieldOffIcon,
  WifiOff: WifiOffIcon,
  CheckCircle2: CheckCircle2Icon,
  LogIn: LogInIcon,
  MonitorSmartphone: MonitorSmartphoneIcon,
  Film: FilmIcon,
  Home: Home,
  Keyboard: KeyboardIcon,
  Box: Box,
  Power: Power,
  FolderClosed: FolderClosedIcon,
  Headphones: HeadphonesIcon,
  Scan: ScanIcon,
  Link2Off: Link2OffIcon,
  AtSign: AtSignIcon,
  FingerprintPattern: FingerprintPatternIcon,
  FolderSearch: FolderSearchIcon,
  MousePointer2: MousePointer2Icon,
  RadioTower: RadioTower,
  BookOpen: BookOpenIcon,
  MessageSquareOff: MessageSquareOffIcon,
  Send: SendIcon,
  SmilePlus: SmilePlusIcon,
  XCircle: XCircleIcon,
  GitMerge: GitMergeIcon,
  GitPullRequestArrow: GitPullRequestArrowIcon,
  GitPullRequestClosed: GitPullRequestClosedIcon,
  GitPullRequestDraft: GitPullRequestDraftIcon,
  CalendarArrowUp: CalendarArrowUpIcon,
  UserLock: UserLockIcon,
  OctagonX: OctagonXIcon,
  UserRoundX: UserRoundXIcon,
  ArchiveX: ArchiveX,
  CheckCheck: CheckCheckIcon,
  QrCode: QrCodeIcon,
  ArrowUpDown: ArrowUpDownIcon,
  CircleHelp: CircleHelpIcon,
  UnfoldVertical: UnfoldVerticalIcon,
  FoldVertical: FoldVerticalIcon,
  ClockAlert: ClockAlertIcon,
  FileJson: FileJsonIcon,
  CloudOff: CloudOffIcon,
  ArrowUpCircle: ArrowUpCircleIcon,
  LockOpen: LockOpenIcon,
  Activity: ActivityIcon,
  Battery: BatteryIcon,
  Database: DatabaseIcon,
  MemoryStick: MemoryStickIcon,
  Route: RouteIcon,
  Inbox: InboxIcon,
  MessageSquareText: MessageSquareTextIcon,
  Shuffle: ShuffleIcon,
  SquareDashed: SquareDashedIcon,
  VolumeX: VolumeXIcon,
  PackagePlus: PackagePlusIcon,
  Upload: UploadIcon,
  AudioLines: AudioLinesIcon,
  MicOff: MicOffIcon,
  CircleDotDashed: CircleDotDashedIcon,
  PanelLeftClose: PanelLeftCloseIcon,
  PanelLeft: PanelLeftIcon,
  TrendingDown: TrendingDownIcon,
  TrendingUp: TrendingUpIcon,
  Hourglass: HourglassIcon,
};
