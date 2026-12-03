/*
 * Starter answers for the First-Day Reset: three per question for each life
 * area. `label` is the chip text; `text` is what a tap puts in the field, in
 * the first person, so the plan reads naturally. People can edit it freely.
 * Drafted December 3, 2026 for Nick's approval; Build 28 reuses this list.
 */
(function (root) {
  "use strict";
  root.IPStarters = {
    areas: [
      { id: "health", label: "Health & Body" },
      { id: "wealth", label: "Wealth & Career" },
      { id: "relationships", label: "Relationships" },
      { id: "mind", label: "Mind & Spirit" },
      { id: "craft", label: "Craft & Skills" }
    ],
    startingPoint: {
      health: [
        { label: "Scrolling late, waking up drained", text: "I keep scrolling late and waking up drained." },
        { label: "Skipping the workouts I plan", text: "I keep skipping the workouts I plan." },
        { label: "Snacking through the afternoon slump", text: "I keep snacking through the afternoon slump." }
      ],
      wealth: [
        { label: "Spending first, checking later", text: "I keep spending first and checking my balance later." },
        { label: "Busy all day, nothing important done", text: "I keep ending busy days without doing the work that matters." },
        { label: "Putting off the job search", text: "I keep putting off looking for better work." }
      ],
      relationships: [
        { label: "On my phone while they're talking", text: "I keep checking my phone when the people I love are talking." },
        { label: "Losing touch with old friends", text: "I keep losing touch with friends I care about." },
        { label: "Giving my family what's left over", text: "I keep giving my family whatever energy is left over." }
      ],
      mind: [
        { label: "Reaching for my phone before I'm up", text: "I keep reaching for my phone before I'm even out of bed." },
        { label: "Lying awake replaying the day", text: "I keep lying awake replaying everything I said." },
        { label: "Rushing, never calm", text: "I keep rushing from one thing to the next and never feel calm." }
      ],
      craft: [
        { label: "Ideas that never get finished", text: "I keep collecting ideas and never finishing any of them." },
        { label: "Waiting until I feel ready", text: "I keep waiting to feel ready before I start." },
        { label: "Practicing only when I'm in the mood", text: "I keep skipping practice unless I'm in the mood." }
      ]
    },
    direction: {
      health: [
        { label: "Steady energy and a daily walk", text: "I want to have steady energy and walk every day." },
        { label: "Sleep well, wake up rested", text: "I want to sleep seven hours and wake up rested." },
        { label: "Feel strong in my own body", text: "I want to feel strong and comfortable in my own body." }
      ],
      wealth: [
        { label: "Savings that grow every month", text: "I want to save something every month and pay down my debt." },
        { label: "A career I'm proud of", text: "I want a career I'm proud of that pays fairly." },
        { label: "A side project that earns", text: "I want to build a side project that earns its first dollar." }
      ],
      relationships: [
        { label: "Present with my family", text: "I want to be fully present with my family in the evenings." },
        { label: "Friends I actually see", text: "I want to see my close friends every month, not just text them." },
        { label: "A partner who feels chosen", text: "I want to make my partner feel chosen every week." }
      ],
      mind: [
        { label: "Calm, clear mornings", text: "I want to start my mornings calm and clear before I check anything." },
        { label: "Attention on what matters", text: "I want to give my attention to what matters, not to feeds." },
        { label: "A quieter, more peaceful head", text: "I want to feel less anxious and more at peace with my day." }
      ],
      craft: [
        { label: "Write a little every day", text: "I want to write every morning and finish my first draft this year." },
        { label: "Finish and share one project", text: "I want to finish one creative project and share it publicly." },
        { label: "Get good at a new skill", text: "I want to learn a new skill well enough to use it every week." }
      ]
    }
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
