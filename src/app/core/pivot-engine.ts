export const pivotEngine = {
  name: 'Pivot Engine',
  category: 'AI-Assisted Product Engineering / Data Analytics',
  role: 'Product direction & TypeScript architecture',
  description:
    'I led a prototype for a reusable alternative to Flexmonster. A typed report contract defines how records become a pivot table and which edits a user can make.',
  contributions: [
    'Kept filtering, grouping and totals in a TypeScript kernel that runs independently of Angular.',
    'Defined tasks for Codex, reviewed Claude’s findings and decided which changes to accept.',
  ],
  technologies: ['TypeScript', 'Angular', 'Codex', 'Claude'],
  // Original illustrative values, independent of the engine and its fixtures.
  example: {
    groups: [
      { name: 'Group A', records: 8, sum: 80, average: 10 },
      { name: 'Group B', records: 2, sum: 60, average: 30 },
    ],
    total: { name: 'Overall', records: 10, sum: 140, average: 14 },
    explanation: 'Averaging the two group averages would give 20. The kernel uses all ten records, so the larger group carries more weight.',
  },
  architecture: {
    title: 'Inside Pivot Engine',
    flows: [
      {
        kind: 'workflow',
        name: 'AI workflow',
        phases: [
          {
            label: 'Direction', actor: 'Owner', icon: 'target',
            steps: ['Define the reporting rule and its limits.', 'Specify a task and the evidence I need.'],
          },
          {
            label: 'Implementation', actor: 'Codex', icon: 'code',
            steps: ['Read the architecture and allowed scope.', 'Implement the change and add tests.'],
          },
          {
            label: 'Verification', actor: 'Tests + Claude', icon: 'layers',
            steps: ['Run automated tests against expected results.', 'Claude reviews the code and test evidence independently.'],
          },
          {
            label: 'Decision', actor: 'Owner', icon: 'git',
            steps: ['Request fixes and repeat the checks and review.', 'Accept the change or hold it for more work.'],
          },
        ],
        legend: ['Engineering workflow'],
        insight: 'Matching the old engine can preserve a bug. For corrected cases, I required expected results derived independently of either implementation.',
      },
      {
        kind: 'pivot',
        name: 'Architecture',
        contract: [
          { title: 'Report definition', detail: 'Defines fields, axes, measures and filters.' },
          { title: 'Capability model', detail: 'Specifies which edits each execution mode supports.' },
        ],
        paths: [
          {
            title: 'Local execution', context: 'Angular prototype', icon: 'screen',
            nodes: [
              { title: 'Pivot Viewer', detail: 'Captures a report edit in Angular.' },
              { title: 'Client Session Engine', detail: 'Checks the edit and requests a local result.' },
              { title: 'TypeScript Pivot Kernel', detail: 'Filters and aggregates records, builds hierarchies and totals, and sorts groups.' },
              { title: 'Grid Adapter', detail: 'Maps the committed result to rows and columns for the viewer.' },
            ],
          },
          {
            title: 'Server-backed execution', context: 'Separate prototype', icon: 'api',
            nodes: [
              { title: 'Remote session', detail: 'Requests a report or expands a group.' },
              { title: 'PB03 client', detail: 'Requests the required cells from the query service.' },
              { title: 'Query service', detail: 'Groups and aggregates the requested data on the server.' },
              { title: 'PB03 response checks', detail: 'Rejects stale or invalid replies before merging cells into session state.' },
            ],
          },
        ],
        legend: ['Local', 'Server-backed'],
        insight: 'The Angular prototype runs locally. Separate tests covered the server-backed path. There’s no automatic mirroring between modes.',
      },
    ],
  },
  caseStudy: {
    title: 'Beyond Vibe Coding · Engineering with AI agents',
    intro:
      'I give coding agents a specific change and define what would convince me it works. In one review, Claude found an input that could reverse the order of grouping fields. I asked for a focused fix and regression tests on both rows and columns. I accepted the change after independent review of the correction.',
    milestones: [
      { value: '30', title: 'Features catalogued', detail: 'The catalogue distinguishes implemented behavior from gaps and planned work.' },
      { value: '10', title: 'Local aggregations', detail: 'The kernel supports sum, median and distinct count among others. Reports can limit those choices.' },
      { value: '1,036', title: 'Small cases passed', detail: 'One kernel verification run used a frozen reference engine and independent checks for corrections.' },
    ],
    note: 'I also reviewed synthetic benchmarks that measured data preparation separately from repeated calculation. Production performance remains unverified.',
  },
} as const;
