import { images } from "@/data/images";

export type InsightSection = {
  heading?: string;
  paragraphs: string[];
  list?: string[];
};

export type Insight = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Enterprise Platforms" | "AI & Automation" | "Cloud & DevOps" | "Delivery";
  /** Attributed to the practice rather than to an invented author. */
  practice: string;
  date: string;
  readingMinutes: number;
  image: string;
  featured?: boolean;
  sections: InsightSection[];
};

export const insights: Insight[] = [
  {
    slug: "why-erp-programmes-fail-after-the-blueprint",
    title: "ERP programmes rarely fail at go-live. They fail at the blueprint.",
    excerpt:
      "By the time an implementation is visibly in trouble, the decision that caused it is usually eighteen months old. Here is where it tends to be made.",
    category: "Enterprise Platforms",
    practice: "Enterprise Platforms Practice",
    date: "2026-06-18",
    readingMinutes: 8,
    image: images.officeMeeting,
    featured: true,
    sections: [
      {
        paragraphs: [
          "There is a familiar pattern in ERP recovery work. The programme is months late, the budget conversation has become adversarial, and everyone is focused on the last three sprints. But the decision that produced the situation was almost always made much earlier, during blueprint, and it was almost always the same decision: the target process was documented as an aspiration rather than agreed as a commitment.",
          "A blueprint that says \"purchase requisitions will be approved within two working days\" is not a specification. It is a hope. The specification is the one that also states who approves in the requester's absence, what happens at the delegation threshold, which categories bypass the flow entirely, and what the system does when none of those apply.",
        ],
      },
      {
        heading: "The three questions that surface it early",
        paragraphs: [
          "Before configuration starts, three questions reliably expose whether a blueprint will hold. They are unglamorous, and they are usually resisted.",
        ],
        list: [
          "Who performs this step today, and how long does it actually take? Not the documented time — the observed time, measured on real transactions.",
          "What do people do when the documented process does not work? Every organisation has workarounds. They are requirements in disguise, and they will reappear after go-live whether or not they were designed for.",
          "Which department loses something in this design? A target process that costs nobody anything has not been designed; it has been described.",
        ],
      },
      {
        heading: "Why the finance conversation has to come first",
        paragraphs: [
          "An ERP is a financial control system that happens to have operational modules attached. If the chart of accounts, the cost object structure and the approval hierarchy are not settled before configuration, every later decision is provisional — and provisional decisions get built anyway, because there is a deadline.",
          "This is the practical reason we put finance-literate people in discovery rather than in a review gate at the end. The cost of changing a cost-centre hierarchy during blueprint is a conversation. The cost of changing it after two territories have gone live is a programme.",
        ],
      },
      {
        heading: "What a defensible blueprint contains",
        paragraphs: [
          "A blueprint you can build against is longer than one you can present. It states the exceptions, names the owner of each decision, records what was explicitly ruled out, and carries a measured baseline for every process it changes — so that the result can later be evaluated rather than asserted.",
        ],
      },
    ],
  },
  {
    slug: "ai-pilots-that-never-reach-production",
    title: "The reason your AI pilot never reached production",
    excerpt:
      "It usually was not accuracy. It was that nobody could answer what happens when the model is wrong, and who is accountable when it is.",
    category: "AI & Automation",
    practice: "AI & Automation Practice",
    date: "2026-05-27",
    readingMinutes: 7,
    image: images.circuitry,
    featured: true,
    sections: [
      {
        paragraphs: [
          "A pilot that performs well in a demonstration and then stalls indefinitely is not usually blocked on model quality. It is blocked because production has requirements a demonstration does not: an owner, an escalation path, a record of what the system decided, and an agreed answer to the question of who is accountable when the output is wrong.",
          "Those are governance questions, and they are cheaper to answer at design time than to retrofit under review.",
        ],
      },
      {
        heading: "Scope the task, not the capability",
        paragraphs: [
          "\"An assistant for the operations team\" cannot be evaluated, so it cannot be approved. \"Classify inbound supplier emails into six categories and attach the matching purchase order, escalating anything below eighty percent confidence\" can be evaluated — and therefore can be signed off, measured and improved.",
          "The narrower framing feels less ambitious. It is the one that reaches production.",
        ],
      },
      {
        heading: "Design the failure path first",
        paragraphs: [
          "Every AI system in production needs an explicit answer to four questions before it handles a live transaction.",
        ],
        list: [
          "What is the confidence threshold, and what happens below it?",
          "Who reviews escalated items, and what is the expected volume of that queue?",
          "What is recorded about each decision, and for how long is it retained?",
          "How is a regression detected before a customer finds it?",
        ],
      },
      {
        heading: "Evaluation is infrastructure",
        paragraphs: [
          "Treat the evaluation set the way you treat a test suite: version it, run it in the pipeline, and refuse to ship on a regression. Without it, every prompt or model change is an unmeasured bet on a system that is making commercial decisions.",
          "This is also what makes AI defensible in an audit. Not the model — the record.",
        ],
      },
    ],
  },
  {
    slug: "kubernetes-is-probably-not-your-answer",
    title: "Kubernetes is probably not your answer yet",
    excerpt:
      "Orchestration earns its complexity above a certain scale. Below it, you have bought an operational burden and called it a platform.",
    category: "Cloud & DevOps",
    practice: "Cloud & DevOps Practice",
    date: "2026-05-06",
    readingMinutes: 6,
    image: images.dataCentre,
    sections: [
      {
        paragraphs: [
          "We run Kubernetes for clients where it is the right answer, and we have also spent time removing it from organisations where it was not. The technology is rarely the problem. The mismatch is between the operational burden it carries and the capacity of the team expected to carry it.",
        ],
      },
      {
        heading: "The real cost is the second year",
        paragraphs: [
          "Initial setup is the cheap part, and it is the part vendors demonstrate. The ongoing cost is upgrades, certificate rotation, ingress behaviour, resource tuning, node lifecycle and a networking model that requires genuine expertise to debug under pressure.",
          "If one engineer holds that knowledge, you do not have a platform. You have a dependency.",
        ],
      },
      {
        heading: "A more honest sequence",
        paragraphs: [
          "The capabilities usually wanted from Kubernetes — reproducible environments, safe rollback, horizontal scaling — are available much earlier and much more cheaply. Get them in this order.",
        ],
        list: [
          "Infrastructure as code, so environments are reproducible from version control rather than memory",
          "A pipeline that builds, tests and promotes a versioned artefact with no manual steps",
          "Managed container hosting, which covers a great many workloads without cluster operations",
          "Observability good enough to detect an incident before a customer reports it",
          "Then orchestration, when scale, workload density or multi-tenancy genuinely require it",
        ],
      },
      {
        heading: "When it is the right answer",
        paragraphs: [
          "Many services with genuinely different scaling profiles; meaningful bin-packing gains; a team with the capacity to operate it; or a compliance position that requires workload-level control. If two or more of those hold, orchestration is likely to repay its cost. If none do, it is a resume line item with an on-call rota attached.",
        ],
      },
    ],
  },
  {
    slug: "measuring-transformation-before-you-change-anything",
    title: "If you did not measure it beforehand, you cannot claim it afterwards",
    excerpt:
      "The most valuable hour in a transformation programme is spent recording how bad things are before you improve them.",
    category: "Delivery",
    practice: "Delivery Practice",
    date: "2026-04-14",
    readingMinutes: 5,
    image: images.officeInterior,
    sections: [
      {
        paragraphs: [
          "Ask an organisation eighteen months after a transformation programme whether it worked and you will often get a genuinely divided answer. Not because the outcome is ambiguous, but because nobody wrote down the starting position — so the debate is between recollections.",
          "A baseline is unglamorous and takes days rather than weeks. It is the difference between a result and an opinion.",
        ],
      },
      {
        heading: "What is worth baselining",
        paragraphs: [
          "Keep it small enough to actually collect, and choose measures that are hard to argue with later.",
        ],
        list: [
          "Cycle time for the process you are changing, measured on real transactions rather than described",
          "Manual effort: hours per period, and which roles absorb it",
          "Rework and error rates, including how errors are currently discovered",
          "The number of systems a single fact is entered into today",
          "Elapsed time to answer a specific recurring business question",
        ],
      },
      {
        heading: "Agree the target in the same units",
        paragraphs: [
          "A target expressed as \"improved efficiency\" cannot be met or missed. A target expressed as \"requisition-to-order cycle time from six days to two, with approval evidence produced by the system\" can be, and it changes how the programme is run — because the team can tell whether it is winning.",
          "It also changes the conversation at the end, from persuasion to arithmetic.",
        ],
      },
    ],
  },
  {
    slug: "integration-debt-is-the-real-legacy-problem",
    title: "Integration debt is the real legacy problem",
    excerpt:
      "Old systems are rarely what makes an estate hard to change. The undocumented connections between them are.",
    category: "Enterprise Platforms",
    practice: "Enterprise Platforms Practice",
    date: "2026-03-25",
    readingMinutes: 6,
    image: images.networkCables,
    sections: [
      {
        paragraphs: [
          "Legacy modernisation is usually framed around the age of the applications. In practice, a well-understood twelve-year-old system with clear boundaries is far easier to work with than a modern one wired to six others through interfaces nobody documented.",
          "The constraint is rarely the software. It is the connections — and specifically, the connections nobody can inventory.",
        ],
      },
      {
        heading: "How integration debt accumulates",
        paragraphs: [
          "It is never a decision. It is a series of reasonable shortcuts: a direct database read because the API did not exist yet, a nightly file drop because the deadline was Friday, a field repurposed because adding one required a change request. Each is defensible in isolation. Together they mean no system can change without coordinating a release across four teams.",
        ],
      },
      {
        heading: "Inventory before architecture",
        paragraphs: [
          "Before any target architecture is drawn, produce an honest map of what currently talks to what — including the file drops, the direct database reads and the scheduled scripts on someone's workstation. This exercise is uncomfortable and consistently the highest-value week of an assessment.",
        ],
        list: [
          "Every interface, its direction, trigger and owner",
          "Which system is authoritative for each shared entity — and where two both believe they are",
          "What happens today when an interface fails, and who finds out",
          "Which connections exist only because of a deadline that has long passed",
        ],
      },
      {
        heading: "Pay it down at the boundary",
        paragraphs: [
          "You do not need to replace the applications to fix this. Put a versioned contract in front of each system, route new consumers through it, and migrate existing ones as they change for other reasons. The estate becomes changeable long before it becomes modern — which is the outcome that was actually wanted.",
        ],
      },
    ],
  },
  {
    slug: "build-versus-buy-total-cost",
    title: "Build versus buy is a five-year question, not a licence comparison",
    excerpt:
      "The comparison that decides most platform choices leaves out the costs that end up dominating it.",
    category: "Delivery",
    practice: "Delivery Practice",
    date: "2026-02-19",
    readingMinutes: 5,
    image: images.library,
    sections: [
      {
        paragraphs: [
          "Build-versus-buy decisions are frequently made by comparing an annual licence cost against a development estimate. Both figures are the smallest number in their respective columns, which is why the decision so often looks wrong three years later.",
        ],
      },
      {
        heading: "What the buy column usually omits",
        paragraphs: [
          "Licence cost is the entry fee. The rest of the column tends to appear during implementation.",
        ],
        list: [
          "Implementation and configuration, which frequently exceeds first-year licence cost",
          "Integration into the existing estate, priced per interface",
          "The cost of adapting your process to the package, or of customising away from support",
          "Upgrade effort, especially where customisation has drifted outside supported extension points",
          "Exit cost: what it takes to get your data out in a usable shape",
        ],
      },
      {
        heading: "What the build column usually omits",
        paragraphs: [
          "Initial development is a fraction of lifetime cost, and the omitted items are the ones that persist.",
        ],
        list: [
          "Maintenance, dependency upgrades and security patching, indefinitely",
          "Operational cost: monitoring, on-call, incident response",
          "Knowledge concentration risk, and what happens when the original engineers move on",
          "The opportunity cost of engineering capacity spent on a solved problem",
        ],
      },
      {
        heading: "The question worth asking instead",
        paragraphs: [
          "Is this process a source of competitive advantage, or is it table stakes? Buy the table stakes and accept the package's opinion about how it should work. Build where the process is genuinely yours and the advantage is worth owning the maintenance burden for.",
          "Most organisations have that backwards: heavily customised commodity systems, and spreadsheets running the thing they are actually good at.",
        ],
      },
    ],
  },
];

export function findInsight(slug: string) {
  return insights.find((insight) => insight.slug === slug);
}

export const insightCategories = [
  "Enterprise Platforms",
  "AI & Automation",
  "Cloud & DevOps",
  "Delivery",
] as const;
