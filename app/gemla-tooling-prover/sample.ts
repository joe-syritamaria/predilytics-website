/* The sample report on the overview page: part HOUSING, revision 1, resin HDPE, rules D1.
   All values and pictures come from that report; "changes" sums up its lists by the party that decides. */

export type Design = {
  id: "drawn" | "a" | "b" | "c";
  tab: string;
  name: string;
  verdict: string;
  met: number;
  change: number;
  open: number;
  /* in the order of MEASURES */
  values: number[];
  changes: { customer: string[]; "Mold maker": string[]; Molder: string[] };
};

export const MEASURES = [
  { name: "Injection pressure", unit: "MPa" },
  { name: "Shear stress at the wall", unit: "MPa" },
  { name: "Trapped air", unit: "cm³" },
  { name: "Part weight", unit: "g" },
  { name: "Cooling time of the walls", unit: "s" },
];

export const DESIGNS: Design[] = [
  {
    id: "drawn",
    tab: "As drawn",
    name: "The part as the customer sent it",
    verdict: "Needs changes before tooling can quote.",
    met: 60,
    change: 33,
    open: 5,
    values: [25.7, 0.29, 54.6, 45.2, 13.4],
    changes: { customer: [], "Mold maker": [], Molder: [] },
  },
  {
    id: "a",
    tab: "Option A",
    name: "Two gates on opposite sides",
    verdict: "Recommended. The customer’s part stays as drawn.",
    met: 117,
    change: 0,
    open: 3,
    values: [13.4, 0.2, 0, 45.3, 13.4],
    changes: {
      customer: [],
      "Mold maker": [
        "Second gate at the back wall, balanced runner",
        "25 vents at openings, ribs and bosses",
        "4 ejectors, 8 mm",
      ],
      Molder: [],
    },
  },
  {
    id: "b",
    tab: "Option B",
    name: "Thicker walls",
    verdict: "Keeps one gate and asks the customer for a new revision.",
    met: 110,
    change: 1,
    open: 3,
    values: [15.4, 0.22, 0, 53.1, 18.8],
    changes: {
      customer: ["Walls 15% thicker, for example 2.85 mm at the top", "Slots S2 and S3 moved by 1 mm"],
      "Mold maker": ["Larger gate: 80% of the wall", "21 vents", "6 ejectors, 10 mm"],
      Molder: ["Melt at 260 °C", "Hold time 8.5 s", "Fill time 1.68 s"],
    },
  },
  {
    id: "c",
    tab: "Option C",
    name: "Mold work only, one gate",
    verdict: "Keeps the part and the single gate. Shear stress stays above the usual limit.",
    met: 105,
    change: 1,
    open: 3,
    values: [25.2, 0.29, 0, 47, 13.4],
    changes: {
      customer: [],
      "Mold maker": ["Larger gate: 80% of the wall", "20 vents", "4 ejectors, 8 mm"],
      Molder: [],
    },
  },
];

/* What a tooling quote and a piece-part quote start from: option A of the same report. */
export const QUOTE_VALUES = {
  tool: [
    { name: "Parting line", value: "At z = 0, opening along z" },
    { name: "Slides", value: "2, for side openings U1 and U2" },
    { name: "Shutoffs", value: "3 at 5 degrees, 2 to confirm" },
    { name: "Gates", value: "2, each 4 × 1.5 mm" },
    { name: "Ejectors", value: "4, diameter 8 mm" },
    { name: "Vents beside the parting line", value: "25" },
  ],
  piece: [
    { name: "Part weight", value: "45.3 g, HDPE" },
    { name: "Force on the mold halves", value: "319 kN, about 36 US tons" },
    { name: "Injection pressure, without runner", value: "13.4 MPa" },
    { name: "Gate sealed after", value: "3 s" },
    { name: "Cooling time, walls", value: "13.4 s" },
    { name: "Cooling time, ribs and bosses", value: "18.2 s" },
  ],
};
