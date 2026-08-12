export type ProcessStage = {
  id: string;
  name: string;
  /** The question this stage exists to answer. */
  question: string;
  summary: string;
  activities: string[];
  /** What the client physically receives. */
  output: string;
};

/**
 * The delivery journey. Each stage names its own exit condition, because the
 * common failure in transformation programmes is moving forward without one.
 */
export const processStages: ProcessStage[] = [
  {
    id: "discover",
    name: "Discover",
    question: "What is actually happening today, and what does it cost?",
    summary:
      "We map the current process as it is really performed, including the workarounds, and put a number against the cost of each one. This is where most of the value of an engagement is decided.",
    activities: [
      "Stakeholder interviews across finance, operations and IT",
      "Process walkthrough with the people doing the work",
      "System and integration inventory",
      "Cost and cycle-time baseline",
    ],
    output: "Current-state assessment with a costed problem statement",
  },
  {
    id: "strategise",
    name: "Strategise",
    question: "What should we change, in what order, and what will we not do?",
    summary:
      "A sequenced plan with the reasoning visible. We are explicit about which problems we are deliberately leaving alone, because an unlimited scope is the most reliable way to deliver nothing.",
    activities: [
      "Target architecture and platform selection",
      "Build-versus-buy analysis with cost of ownership",
      "Phased roadmap with reversible increments",
      "Business case and success measures agreed in writing",
    ],
    output: "Target architecture, roadmap and agreed success measures",
  },
  {
    id: "build",
    name: "Build",
    question: "Is it working, and can we see it working?",
    summary:
      "Delivery in short increments against the agreed measures, with working software reviewed by the people who will use it. Documentation and tests are written as we go, not gathered at the end.",
    activities: [
      "Configuration, engineering and integration in two-week increments",
      "Automated testing and code review from the first commit",
      "Fortnightly demonstration to business stakeholders",
      "Data migration built and rehearsed early, not last",
    ],
    output: "Working, tested, documented increments in a live environment",
  },
  {
    id: "deploy",
    name: "Deploy",
    question: "What happens if this goes wrong on the day?",
    summary:
      "Cutover is rehearsed before it is performed. Every step has a rollback, an owner and a time box, and the decision to proceed is made against criteria set in advance.",
    activities: [
      "Cutover plan with rehearsal and timed dry run",
      "Go/no-go criteria agreed before the window opens",
      "Rollback procedure tested, not just written",
      "Training, floor-walking and hypercare cover",
    ],
    output: "Rehearsed cutover, trained users, tested rollback",
  },
  {
    id: "support",
    name: "Support",
    question: "Is it still delivering the result we agreed?",
    summary:
      "The value of a transformation accrues after go-live. We keep measuring against the original success criteria and keep improving the system on a schedule rather than on escalation.",
    activities: [
      "Monitoring, alerting and defined response targets",
      "Adoption measurement against the original baseline",
      "Scheduled improvement releases",
      "Regular service review with named ownership",
    ],
    output: "Operating service with measured outcomes and a change calendar",
  },
];
