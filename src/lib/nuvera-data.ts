export type PillarCategory = "Body" | "Eyes" | "Mind";

export interface GuidedStep {
  title: string;
  instruction: string;
  durationSec: number;
}

export interface PracticeActivity {
  id: string;
  category: PillarCategory;
  title: string;
  durationLabel: string;
  durationMin: number;
  posture: string;
  effort: string;
  shortDesc: string;
  tagline?: string;
  isPlus?: boolean;
  steps: GuidedStep[];
}

export const PRACTICES: PracticeActivity[] = [
  {
    id: "neck-shoulder-release",
    category: "Body",
    title: "Neck & Shoulder Release",
    durationLabel: "3 min",
    durationMin: 3,
    posture: "Seated · Gentle",
    effort: "Soft haptic pacing",
    shortDesc:
      "Gentle seated micro-movements to unravel upper spine tension and relax the trapezoids from prolonged keyboard use.",
    tagline: "Postural ease",
    steps: [
      {
        title: "Sit comfortably",
        instruction: "Let your shoulders rest naturally away from your ears.",
        durationSec: 60,
      },
      {
        title: "Relax your shoulders",
        instruction: "Breathe slowly and let upper-back tension soften.",
        durationSec: 60,
      },
      {
        title: "Return to a neutral position",
        instruction: "Face forward gently and notice the ease in your neck.",
        durationSec: 60,
      },
    ],
  },
  {
    id: "release-desk-tension",
    category: "Body",
    title: "Release desk tension",
    durationLabel: "5 min",
    durationMin: 5,
    posture: "Seated",
    effort: "Guided stretch",
    shortDesc:
      "Gentle spinal rotation to unglue stiffness from long desk blocks.",
    tagline: "Postural ease",
    isPlus: true,
    steps: [
      {
        title: "Unclench your jaw & hands",
        instruction: "Rest your palms softly on your thighs.",
        durationSec: 90,
      },
      {
        title: "Gentle torso rotation",
        instruction: "Turn slowly right, breathe, then turn slowly left.",
        durationSec: 120,
      },
      {
        title: "Shoulder roll & settle",
        instruction: "Three unhurried shoulder circles backward.",
        durationSec: 90,
      },
    ],
  },
  {
    id: "eyes-20-20-20",
    category: "Eyes",
    title: "Eyes — 20-20-20 Distance Focus",
    durationLabel: "2 min",
    durationMin: 2,
    posture: "Seated",
    effort: "Optional chime",
    shortDesc:
      "Rest your gaze on a natural distant point beyond the monitor to soften ocular convergence and relieve strain.",
    tagline: "Screen relief",
    steps: [
      {
        title: "Soften your gaze",
        instruction: "Look past the edge of your monitor toward a distant wall or window.",
        durationSec: 40,
      },
      {
        title: "Slow natural blinks",
        instruction: "Blink gently 10 times without squinting.",
        durationSec: 40,
      },
      {
        title: "Return gently",
        instruction: "Refocus smoothly before returning to your screen.",
        durationSec: 40,
      },
    ],
  },
  {
    id: "gentle-eye-blinks",
    category: "Eyes",
    title: "Gentle Eye Blinks",
    durationLabel: "1 min",
    durationMin: 1,
    posture: "Seated",
    effort: "Soft pacing",
    shortDesc:
      "Take a moment to blink gently and naturally to rehydrate tired eyes.",
    steps: [
      {
        title: "Close & soften",
        instruction: "Let your eyelids close without squeezing.",
        durationSec: 30,
      },
      {
        title: "Slow blink rhythm",
        instruction: "Blink slowly every 3 seconds with relaxed facial muscles.",
        durationSec: 30,
      },
    ],
  },
  {
    id: "look-away-reset",
    category: "Eyes",
    title: "Look Away Reset",
    durationLabel: "2 min",
    durationMin: 2,
    posture: "Seated",
    effort: "Gentle",
    shortDesc:
      "Shift your gaze away from the screen and focus on something farther away.",
    steps: [
      {
        title: "Find a distant point",
        instruction: "Pick a calm object at least 20 feet away.",
        durationSec: 60,
      },
      {
        title: "Horizontal sweep",
        instruction: "Slowly move your gaze in gentle directions without forcing it.",
        durationSec: 60,
      },
    ],
  },
  {
    id: "palming-pause",
    category: "Eyes",
    title: "Palming Pause",
    durationLabel: "1 min",
    durationMin: 1,
    posture: "Seated",
    effort: "Dark rest",
    shortDesc:
      "Rest your closed eyes gently with your warm palms without applying pressure.",
    steps: [
      {
        title: "Warm your palms",
        instruction: "Rub your hands lightly together for 5 seconds.",
        durationSec: 20,
      },
      {
        title: "Cup gently over closed eyes",
        instruction: "Rest in warm darkness and breathe slowly.",
        durationSec: 40,
      },
    ],
  },
  {
    id: "distance-focus-pause",
    category: "Eyes",
    title: "Distance Focus Pause",
    durationLabel: "1 min",
    durationMin: 1,
    posture: "Seated",
    effort: "Focus shift",
    shortDesc: "Alternate your attention between nearby and distant objects.",
    steps: [
      {
        title: "Near to far",
        instruction: "Look at your thumb for 5 seconds, then a distant point for 10.",
        durationSec: 60,
      },
    ],
  },
  {
    id: "screen-free-pause",
    category: "Eyes",
    title: "Screen Free Pause",
    durationLabel: "1 min",
    durationMin: 1,
    posture: "Seated",
    effort: "Quiet",
    shortDesc: "Step away from your screen and enjoy a short visual rest.",
    steps: [
      {
        title: "Look away from all screens",
        instruction: "Rest your eyes and notice ambient light around you.",
        durationSec: 60,
      },
    ],
  },
  {
    id: "unclenched-breath",
    category: "Mind",
    title: "Mind — Unclenched Breath",
    durationLabel: "4 min",
    durationMin: 4,
    posture: "Seated",
    effort: "4s Out · 4s Hold",
    shortDesc:
      "A reassuring 4-second box breath pattern to downshift cognitive overload and soothe the autonomic nervous system.",
    tagline: "Mental spaciousness",
    steps: [
      {
        title: "Inhale softly for 4 seconds",
        instruction: "Let your belly rise gently without forcing a deep breath.",
        durationSec: 80,
      },
      {
        title: "Hold & soften for 4 seconds",
        instruction: "Unclench your jaw and let your tongue drop from the roof of your mouth.",
        durationSec: 80,
      },
      {
        title: "Slow 4-second exhale",
        instruction: "Release the air smoothly and settle back into your chair.",
        durationSec: 80,
      },
    ],
  },
  {
    id: "midday-cognitive-reset",
    category: "Mind",
    title: "Midday Cognitive Reset",
    durationLabel: "3 min",
    durationMin: 3,
    posture: "Seated · Audio guided",
    effort: "Low effort",
    shortDesc:
      "A gentle breathing and grounding pause to help clear your head between back-to-back calls.",
    tagline: "Mind • Practical Reset",
    steps: [
      {
        title: "Settle your posture",
        instruction: "Feel both feet resting solidly on the floor.",
        durationSec: 60,
      },
      {
        title: "Three slow breaths",
        instruction: "Exhale slightly longer than you inhale.",
        durationSec: 120,
      },
    ],
  },
  {
    id: "deep-breathing-pause",
    category: "Mind",
    title: "Deep Breathing Pause",
    durationLabel: "2 min",
    durationMin: 2,
    posture: "Seated",
    effort: "Breathing",
    shortDesc: "Slow down and follow a gentle breathing rhythm.",
    steps: [
      {
        title: "Natural inhale & long exhale",
        instruction: "Breathe in for 4 counts, breathe out for 6 counts.",
        durationSec: 120,
      },
    ],
  },
  {
    id: "mindful-moment",
    category: "Mind",
    title: "Mindful Moment",
    durationLabel: "1 min",
    durationMin: 1,
    posture: "Seated",
    effort: "Grounding",
    shortDesc: "Pause briefly and notice what is happening around you.",
    steps: [
      {
        title: "Notice 3 quiet details",
        instruction: "Notice one sound, one texture, and one breath.",
        durationSec: 60,
      },
    ],
  },
  {
    id: "thought-unload",
    category: "Mind",
    title: "Thought Unload",
    durationLabel: "3 min",
    durationMin: 3,
    posture: "Seated",
    effort: "Mental clarity",
    shortDesc: "Write down the thoughts occupying your mind without organising them.",
    steps: [
      {
        title: "Set down open loops",
        instruction: "Name the single thought asking for your attention right now.",
        durationSec: 90,
      },
      {
        title: "Return to one calm next step",
        instruction: "Let the rest wait for after this pause.",
        durationSec: 90,
      },
    ],
  },
  {
    id: "body-awareness-pause",
    category: "Mind",
    title: "Body Awareness Pause",
    durationLabel: "3 min",
    durationMin: 3,
    posture: "Seated",
    effort: "Scan",
    shortDesc:
      "Notice areas of tension and gently bring your attention back to your body.",
    steps: [
      {
        title: "Scan jaw, shoulders, hands",
        instruction: "Soften each area by 10 percent on each exhale.",
        durationSec: 180,
      },
    ],
  },
  {
    id: "guided-calm",
    category: "Mind",
    title: "Guided Calm",
    durationLabel: "5 min",
    durationMin: 5,
    posture: "Seated",
    effort: "Relaxation",
    shortDesc: "Follow a short guided relaxation exercise.",
    isPlus: true,
    steps: [
      {
        title: "Downshift pace",
        instruction: "Close or lower your eyes and lengthen your exhale.",
        durationSec: 300,
      },
    ],
  },
  {
    id: "digital-pause",
    category: "Mind",
    title: "Digital Pause",
    durationLabel: "5 min",
    durationMin: 5,
    posture: "Seated",
    effort: "Screen-free",
    shortDesc:
      "Step away from your screen and give yourself a moment without notifications.",
    steps: [
      {
        title: "Step back from devices",
        instruction: "Take 5 unhurried minutes away from tabs and messages.",
        durationSec: 300,
      },
    ],
  },
];

export const MOOD_OPTIONS = [
  "Grounded",
  "Screen fatigue",
  "Tense shoulders",
  "Refreshed",
  "Scattered mind",
] as const;

export const FOCUS_AREA_OPTIONS = [
  {
    id: "move-more",
    title: "Move more during work",
    desc: "Gentle postural shifts and standing prompts",
  },
  {
    id: "neck-shoulder",
    title: "Reduce neck and shoulder stiffness",
    desc: "Targeted desk stretches for upper body tension",
  },
  {
    id: "rest-eyes",
    title: "Rest my eyes",
    desc: "20-20-20 rule prompts to relieve screen strain",
  },
  {
    id: "mental-stress",
    title: "Reduce mental stress",
    desc: "Breathing exercises and quick mental resets",
  },
  {
    id: "work-habits",
    title: "Build healthier work habits",
    desc: "Gentle hydration and posture awareness cues",
  },
];

export interface ScheduleSlot {
  id: string;
  time: string;
  period: "AM" | "PM";
  category: "body" | "eyes" | "mind";
  prompt: string;
  enabled: boolean;
}

export const DEFAULT_SCHEDULE: ScheduleSlot[] = [
  {
    id: "s-10",
    time: "10:00",
    period: "AM",
    category: "body",
    prompt: "Time to loosen up.",
    enabled: true,
  },
  {
    id: "s-11",
    time: "11:00",
    period: "AM",
    category: "eyes",
    prompt: "Look away from your screen.",
    enabled: true,
  },
  {
    id: "s-12",
    time: "12:00",
    period: "PM",
    category: "mind",
    prompt: "Take a quiet moment.",
    enabled: true,
  },
  {
    id: "s-13",
    time: "1:00",
    period: "PM",
    category: "body",
    prompt: "Release neck & shoulder tension.",
    enabled: true,
  },
  {
    id: "s-14",
    time: "2:00",
    period: "PM",
    category: "eyes",
    prompt: "Rest your eyes for 20 seconds.",
    enabled: true,
  },
];

export const ALL_NUVERA_SCREENS = [
  { num: 1, title: "Onboarding 1 — Welcome", route: "/onboarding?step=1" },
  { num: 2, title: "Onboarding 2 — Why Nuvera", route: "/onboarding?step=2" },
  { num: 3, title: "Onboarding 3 — Focus Areas", route: "/onboarding?step=3" },
  { num: 4, title: "Onboarding 4 — Active Days", route: "/onboarding?step=4" },
  { num: 5, title: "Onboarding 5 — Quiet Hours", route: "/onboarding?step=5" },
  { num: 6, title: "Onboarding 6 — Reminder Frequency", route: "/onboarding?step=6" },
  { num: 7, title: "Onboarding 7 — Setup Summary", route: "/onboarding?step=7" },
  { num: 8, title: "Auth 1 — Sign In", route: "/auth?view=login" },
  { num: 9, title: "Auth 2 — Create Account", route: "/auth?view=register" },
  { num: 10, title: "Auth 3 — Forgot Password", route: "/auth?view=forgot" },
  { num: 11, title: "Auth 4 — Check Email (Verify)", route: "/auth?view=verify" },
  { num: 12, title: "Auth 5 — Update Password", route: "/auth?view=reset" },
  { num: 13, title: "Auth 6 — Sign Out Confirm", route: "/auth?view=signout" },
  { num: 14, title: "Auth 7 — Recovery Link Sent", route: "/auth?view=recovery-sent" },
  { num: 15, title: "Home Screen", route: "/" },
  { num: 16, title: "Today 1 — Explore Practices", route: "/today" },
  { num: 17, title: "Today 2 — Eyes Collection", route: "/today/eyes" },
  { num: 18, title: "Today 3 — Mind Collection", route: "/today/mind" },
  { num: 19, title: "Today 4 — Activity Intro", route: "/practice/neck-shoulder-release" },
  { num: 20, title: "Today 5 — Step 1 of 3", route: "/practice/neck-shoulder-release/session?step=1" },
  { num: 21, title: "Today 6 — Step 2 of 3", route: "/practice/neck-shoulder-release/session?step=2" },
  { num: 22, title: "Today 7 — Step 3 of 3", route: "/practice/neck-shoulder-release/session?step=3" },
  { num: 23, title: "Today 8 — Pause Complete", route: "/practice/neck-shoulder-release/complete" },
  { num: 24, title: "Today 9 — Reminder Settings", route: "/reminders" },
  { num: 25, title: "Today 10 — Reminder Schedule", route: "/reminders/schedule" },
  { num: 26, title: "Today 11 — Notification Preview", route: "/reminders/preview" },
  { num: 27, title: "Profile 1 — Your Profile", route: "/profile" },
  { num: 28, title: "Profile 2 — Personal Info", route: "/profile/personal" },
  { num: 29, title: "Profile 3 — Preferences", route: "/profile/preferences" },
  { num: 30, title: "Profile 4 — Privacy & Data", route: "/profile/privacy" },
  { num: 31, title: "Plus 1 — Nuvera Plus Plans", route: "/plus" },
  { num: 32, title: "Plus 4 — Checkout", route: "/plus/checkout" },
  { num: 33, title: "Plus 5 — Welcome to Plus", route: "/plus/unlocked" },
  { num: 34, title: "Plus 6 — Plus Hub", route: "/plus/home" },
  { num: 35, title: "Plus 2 — Manage Membership", route: "/plus/membership" },
] as const;
