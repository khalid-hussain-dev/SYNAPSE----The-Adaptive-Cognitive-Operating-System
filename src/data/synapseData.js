import {
  Activity,
  Brain,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Flame,
  GraduationCap,
  HeartPulse,
  LayoutDashboard,
  Lightbulb,
  Moon,
  PenTool,
  Presentation,
  Sparkles,
  ClipboardCheck,
  Target,
  Timer,
  Zap,
} from 'lucide-react';

export const modes = {
  study: {
    label: 'Study',
    icon: GraduationCap,
    accent: '#2dd4bf',
    description: 'Structured learning flow',
    canvasTitle: 'Structured Learning Space',
    hci: 'Chunking reduces extraneous cognitive load.',
  },
  focus: {
    label: 'Focus',
    icon: Target,
    accent: '#f4b942',
    description: 'Neural isolation',
    canvasTitle: 'Neural Focus Mode',
    hci: 'A simplified view supports sustained attention.',
  },
  deep: {
    label: 'Deep Work',
    icon: Moon,
    accent: '#7dd3fc',
    description: 'Distraction-free void',
    canvasTitle: 'Deep Work Environment',
    hci: 'Lower information density protects working memory.',
  },
  creative: {
    label: 'Creative',
    icon: PenTool,
    accent: '#fb7185',
    description: 'Flexible ideation space',
    canvasTitle: 'Creative Synthesis Canvas',
    hci: 'Flexible structure helps exploratory thinking.',
  },
  calm: {
    label: 'Calm',
    icon: HeartPulse,
    accent: '#a7f3d0',
    description: 'Emotional regulation',
    canvasTitle: 'Calm Cognitive Layer',
    hci: 'Reduced motion and soft hierarchy regulate stress.',
  },
  presentation: {
    label: 'Presentation',
    icon: Presentation,
    accent: '#f97316',
    description: 'Exhibition storytelling',
    canvasTitle: 'Presentation Mode',
    hci: 'Narrative sequencing strengthens information scent.',
  },
};

export const initialTasks = [
  {
    id: 'task-1',
    title: 'Finalize HCI problem framing',
    area: 'Research',
    priority: 'high',
    energy: 88,
    status: 'active',
  },
  {
    id: 'task-2',
    title: 'Prepare usability test script',
    area: 'Evaluation',
    priority: 'medium',
    energy: 64,
    status: 'queued',
  },
  {
    id: 'task-3',
    title: 'Map adaptive modes to principles',
    area: 'Design',
    priority: 'high',
    energy: 72,
    status: 'queued',
  },
  {
    id: 'task-4',
    title: 'Create exhibition walkthrough',
    area: 'Presentation',
    priority: 'medium',
    energy: 53,
    status: 'queued',
  },
];

export const schedule = [
  { time: '09:30', title: 'Focused research pass', type: 'Deep Work' },
  { time: '11:00', title: 'Prototype interaction review', type: 'Design' },
  { time: '14:20', title: 'SUS survey preparation', type: 'Evaluation' },
];

export const principles = [
  { icon: Brain, label: 'Cognitive Load', value: 'reduced' },
  { icon: Activity, label: 'System Status', value: 'visible' },
  { icon: LayoutDashboard, label: 'Adaptive UI', value: 'active' },
  { icon: Sparkles, label: 'Human AI', value: 'supportive' },
];

export const baseInsights = [
  {
    icon: Lightbulb,
    title: 'Interface recommendation',
    detail: 'Keep the active task expanded and compress secondary widgets.',
    tone: 'calm',
  },
  {
    icon: Zap,
    title: 'Behavioral signal',
    detail: 'Your session is stable enough for Deep Work Mode.',
    tone: 'energy',
  },
  {
    icon: CheckCircle2,
    title: 'HCI traceability',
    detail: 'This layout maps each UI behavior to a visible principle.',
    tone: 'success',
  },
];

export const modeActions = [
  { label: 'Simplify layout', command: 'simplify', icon: LayoutDashboard },
  { label: 'Start focus pulse', command: 'pulse', icon: Flame },
  { label: 'Log insight', command: 'insight', icon: BriefcaseBusiness },
  { label: 'Save evaluation', command: 'snapshot', icon: ClipboardCheck },
  { label: 'Schedule review', command: 'review', icon: CalendarDays },
  { label: 'Generate idea', command: 'idea', icon: Sparkles },
  { label: 'Reset session', command: 'reset', icon: Timer },
];

export const hciRubric = [
  {
    label: 'Visibility of system status',
    signal: 'Live metrics and mode state remain visible during use.',
  },
  {
    label: 'Cognitive load reduction',
    signal: 'High-load signals trigger simplification and Calm Mode recommendations.',
  },
  {
    label: 'Flexibility and efficiency',
    signal: 'Users can switch modes through the feature drawer or command bar.',
  },
  {
    label: 'Human-centered AI',
    signal: 'AI suggestions are short, actionable, and never force a decision.',
  },
  {
    label: 'Evaluation readiness',
    signal: 'Session snapshots can be exported for course reporting.',
  },
];
