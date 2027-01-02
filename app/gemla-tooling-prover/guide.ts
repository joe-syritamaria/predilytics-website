/* The user guide of GEMLA Tooling Prover: one customer part, from the RFQ to the tooling quote.
   Every task is one entry; the panel on the online page shows them as they stand here.
   To change a step, change its words below. Task ids are used by links, so keep them. */

export type Task = {
  id: string;
  title: string;
  where: string; // who usually does it
  intro: string;
  needs?: string[];
  steps?: { action: string; detail?: string }[];
  table?: { head: [string, string]; rows: [string, string][] };
  result?: string;
  tips?: string[];
};

export type Chapter = { title: string; tasks: Task[] };

const EVERYONE = "Everyone";
const MARKETING = "Marketing";
const BOTH = "Marketing and customer";
const TOOLING = "Tooling engineer";

export const GUIDE: Chapter[] = [
  {
    title: "Start here",
    tasks: [
      {
        id: "how-it-works",
        title: "How Tooling Prover works",
        where: EVERYONE,
        intro:
          "Tooling Prover answers one question for every part in an RFQ: can we mold it as drawn, and if not, what has to change?",
        steps: [
          { action: "Upload the customer’s 3D part.", detail: "One STEP file for each part." },
          { action: "Choose the resin and the gate.", detail: "The program can pick the gate for you." },
          { action: "Read the feasibility result.", detail: "It counts what is met, what needs a change and what waits for a value." },
          { action: "Send the DFM report to the customer.", detail: "It shows each change with its place, value and limit, and up to three options." },
          { action: "Check the revised part.", detail: "Once it is clear, tooling opens it and quotes." },
        ],
        result: "A part that is ready for the tooling quote, and a report that everybody can read.",
        tips: ["The report supports your decision. The release for production stays with your responsible engineers."],
      },
      {
        id: "who-does-what",
        title: "Who does what",
        where: EVERYONE,
        intro: "Each person joins at one point, and the report goes with the part.",
        table: {
          head: ["Person", "What they do"],
          rows: [
            ["Customer", "Sends the RFQ with 3D parts, and revises a part where the report asks for it"],
            ["Marketing", "Uploads each part, runs the check and sends the report to the customer"],
            ["Tooling engineer", "Opens the final part with its report and makes the tooling quote"],
          ],
        },
      },
      {
        id: "choose-plan",
        title: "Choose how to use it",
        where: MARKETING,
        intro: "The number of reports you need in a month decides.",
        table: {
          head: ["If you want to", "Choose"],
          rows: [
            ["Download up to 12 reports in 30 days", "Pay per report, $79 each"],
            ["Download 13 reports or more in 30 days", "30-day access, $999"],
            ["Keep all customer files on your own computer", "Enterprise, the desktop application"],
          ],
        },
        tips: [
          "A revised STEP file counts as a new part with its own report.",
          "Use Enterprise for export-controlled parts. They stay off the website.",
        ],
      },
      {
        id: "prepare-part",
        title: "Ask the customer for the right file",
        where: BOTH,
        intro: "A clean 3D file saves the first round of questions. Send this list with your reply to the RFQ.",
        table: {
          head: ["Ask for", "Why"],
          rows: [
            ["One STEP file for each part (.stp or .step)", "Most CAD systems can export it. AP242 is the best choice where it is offered"],
            ["The part alone, as one closed solid", "Assemblies and loose surfaces can be viewed, and the check needs one solid"],
            ["The resin family, for example ABS, PP or PC", "Shrinkage, flow and cooling depend on it"],
            ["Visible faces and texture", "They guide where gate and ejector marks may go"],
            ["Tolerances that matter for the fit", "Your tooling engineer needs them for the quote"],
          ],
        },
        tips: ["Ask the customer if the design is export-controlled (ITAR or EAR) before you upload it."],
      },
    ],
  },
  {
    title: "Check the part",
    tasks: [
      {
        id: "upload-part",
        title: "Upload the part and look at it in 3D",
        where: MARKETING,
        intro: "Do this once for every part in the RFQ.",
        needs: ["One STEP file of one part, 100 MB or less", "Your email address, for the sign-in code"],
        steps: [
          { action: "Enter your email and press Send me a code.", detail: "Type the code from the email, then press Sign in." },
          { action: "Tick the box that you may upload the design.", detail: "You confirm that it is not export-controlled." },
          { action: "Press Choose a file, or drop the STEP file in the box." },
          { action: "Wait for the 3D view.", detail: "Drag to turn the part, scroll to zoom, and use Section to look inside." },
          { action: "Compare size and features with the drawing.", detail: "The panel lists outer size, walls, ribs, bosses and openings." },
        ],
        result: "The part is in your list and ready for the check.",
        tips: ["Name each file by part number before you upload it. The list shows the file name."],
      },
      {
        id: "run-check",
        title: "Choose resin and gate, then run the check",
        where: MARKETING,
        intro: "One press runs the feasibility review, mold flow and the DFM rules together.",
        needs: ["A part with a 3D view", "The resin family from the RFQ"],
        steps: [
          { action: "Choose the resin.", detail: "ABS, PC, PETG, PP, PA, POM, PS, HDPE or LDPE." },
          { action: "Choose the gate.", detail: "Keep “Let the program choose”, or pick a wall where a gate mark is welcome." },
          { action: "Press Run the check.", detail: "Filling, holding, shrinkage and warpage are simulated." },
          { action: "Wait one to two minutes.", detail: "You can close the page and come back." },
        ],
        result: "The number of requirements that are met, need a change, or need a value.",
        tips: [
          "Is the resin still open? Run the check again with another one and compare. It is the same part and the same report price.",
          "You can run up to 10 checks in 30 days. With 30-day access there is no such limit.",
        ],
      },
      {
        id: "read-result",
        title: "Read the feasibility result",
        where: MARKETING,
        intro: "Three numbers tell you the next step with this customer.",
        table: {
          head: ["The result says", "What you do"],
          rows: [
            ["No requirement needs a change", "Download the report and hand the part to tooling"],
            ["Some need a change, and an option closes them", "Open the report. See if the option changes the part or only the mold"],
            ["Some need a value", "Ask the person who has it, for example the press size from molding"],
          ],
        },
        tips: [
          "A change is often small: more draft, a second gate, a vent or a moved slot.",
          "Many findings can have one cause. In the sample housing, one option closes all 33.",
        ],
      },
    ],
  },
  {
    title: "Work with the DFM report",
    tasks: [
      {
        id: "download-report",
        title: "Download the report",
        where: MARKETING,
        intro: "The report comes as a page for reading and as slides you can edit.",
        needs: ["A finished check"],
        steps: [
          { action: "Look at the list under “In the DFM report”." },
          { action: "Press Get the report for $79.", detail: "With 30-day access, press Download the report right away." },
          { action: "Pay on the secure payment page.", detail: "You return to the same part." },
          { action: "Press Download the report.", detail: "You receive one ZIP file." },
          { action: "Save it in the folder of the RFQ." },
        ],
        result: "A report as page and slides, and the table of the part with all measured values.",
        tips: ["Download within 90 days. After that the files are deleted from the website."],
      },
      {
        id: "read-report",
        title: "Find your way in the report",
        where: EVERYONE,
        intro: "Start at the top: the blue box names the recommended option and the work for each party.",
        table: {
          head: ["Section", "What it tells you"],
          rows: [
            ["Options side by side", "Pressure, trapped air, weight, cooling time and changes to the part for every option"],
            ["Findings on the design as asked for", "Each point with its rule, place and value"],
            ["Option A, B, C", "What changes, who decides it, and why"],
            ["Part design, gating, parting line, mold layout", "Draft, gate size, slides and shutoffs"],
            ["Ejection and flow analysis", "Ejector places, fill, weld lines and force on the mold halves"],
            ["Approvals", "Space for customer, mold maker and molder to sign one option"],
          ],
        },
      },
      {
        id: "choose-option",
        title: "Choose an option with the customer",
        where: BOTH,
        intro: "Every option can be a good answer. The question is who changes something, and what it costs.",
        steps: [
          { action: "Look at “changes of the shape of the part”.", detail: "Zero means that the customer’s drawing stays as it is." },
          { action: "Look at the column “decided by”.", detail: "It sorts the work into customer, mold maker and molder." },
          { action: "Compare weight and cooling time.", detail: "Both move the piece-part price." },
          { action: "Agree on one option.", detail: "Write names and date in the approval table." },
        ],
        result: "One option that customer and supplier both agree to.",
        tips: ["Thicker walls fill more easily and cool longer. In the sample, option B adds about 8 g and 5 s."],
      },
      {
        id: "send-to-customer",
        title: "Send the changes to the customer",
        where: MARKETING,
        intro: "The report speaks for itself, so the email can be short.",
        needs: ["The downloaded report", "The option you recommend"],
        steps: [
          { action: "Attach the report page or the slides." },
          { action: "Name the recommended option in the first line." },
          { action: "List only the changes marked “customer”.", detail: "Copy place and value from the report, for example: move slot S2 by 1 mm." },
          { action: "Ask for the revised STEP file and a date." },
        ],
        result: "The customer knows what to change, where, and by how much.",
        tips: ["No change marked “customer”? Then ask for the approval of the option, and go on to the tooling quote."],
      },
    ],
  },
  {
    title: "Close the loop",
    tasks: [
      {
        id: "revised-part",
        title: "Check the revised part",
        where: MARKETING,
        intro: "A short check shows if the revision does what the report asked for.",
        needs: ["The revised STEP file from the customer"],
        steps: [
          { action: "Press Add another file, or go back to Customer parts.", detail: "Add the new file as a new part." },
          { action: "Use the same resin and gate as before.", detail: "Then the two results can be compared." },
          { action: "Run the check.", detail: "The number under “need a change” should be zero, or hold only what you agreed to accept." },
          { action: "Download the report of the final revision.", detail: "This is the one for tooling." },
        ],
        result: "A final part with its own report.",
        tips: ["Keep the revision in the file name, for example housing_r2.stp."],
      },
      {
        id: "hand-to-tooling",
        title: "Hand the part to tooling for the quote",
        where: TOOLING,
        intro: "The tooling engineer starts here, with the final part.",
        needs: ["Final STEP file", "Its DFM report", "Quantity per year and number of cavities asked for"],
        steps: [
          { action: "Read parting line, slides and shutoffs.", detail: "They set the structure of the mold." },
          { action: "Read gates, vents and ejectors.", detail: "They are the work on cavity and core." },
          { action: "Read part weight, force on the mold halves and cooling time.", detail: "They lead to press size and cycle, for one cavity without runner." },
          { action: "Add cavitation, tool steel, runner and lead time.", detail: "These stay your decision." },
          { action: "Send tooling quote and piece-part quote to marketing." },
        ],
        result: "A tooling quote that stands on a checked part.",
        tips: ["Flow data of the exact resin grade makes pressure and shrinkage firmer. Ask for the data sheet when the quote is close."],
      },
    ],
  },
  {
    title: "Help",
    tasks: [
      {
        id: "part-types",
        title: "Which parts can be checked",
        where: EVERYONE,
        intro: "Every STEP file opens in the 3D view. The full check follows the shape of the part.",
        table: {
          head: ["Part", "What you get"],
          rows: [
            ["Flat walls at right angles, with ribs, bosses and openings", "3D view and full check"],
            ["Round or free-form parts", "3D view today. Their full check follows in a later version"],
            ["Several bodies or loose surfaces in one file", "3D view, and a note what to ask the customer for"],
          ],
        },
        tips: ["Send parts that cannot be checked yet to your tooling engineer, together with the 3D file."],
      },
      {
        id: "fix-problems",
        title: "Solve common questions",
        where: EVERYONE,
        intro: "Find what you see on the left.",
        table: {
          head: ["What you see", "What helps"],
          rows: [
            ["“Please choose a STEP file”", "Ask for an export as .stp or .step. STL, IGES and pictures are not read"],
            ["The file is larger than 100 MB", "Ask for the part alone, without the assembly"],
            ["A note that the part is only shown in 3D", "See “Which parts can be checked”"],
            ["The code from the email does not work", "Ask for a new one. A code is valid for one hour"],
            ["The check has not ended", "Close the page and come back in a few minutes. The result stays with the part"],
            ["The payment is on its way", "A bank debit takes some days. The report opens when it has arrived"],
          ],
        },
        tips: ["Still open? Write to support@predilyticsinc.com with the name of the part."],
      },
      {
        id: "files-privacy",
        title: "Customer files and privacy",
        where: EVERYONE,
        intro: "You work with your customer’s design, so these points matter in every NDA.",
        table: {
          head: ["Question", "Answer"],
          rows: [
            ["Who can open the file?", "You, with your sign-in. No other customer can open it"],
            ["How is it stored?", "Encrypted"],
            ["How long is it kept?", "90 days, or until you press Delete"],
            ["What about ITAR and EAR?", "Such parts stay off the website. Use the desktop application"],
          ],
        },
      },
      {
        id: "words",
        title: "Words in the report",
        where: EVERYONE,
        intro: "Short answers for a talk with the customer.",
        table: {
          head: ["Word", "Meaning"],
          rows: [
            ["DFM", "Design for manufacturing: is the part shaped so that it can be molded well?"],
            ["Draft", "A small angle on the walls, so the part slides out of the mold"],
            ["Gate", "The place where the plastic enters the part"],
            ["Vent", "A fine gap in the mold that lets air escape while the plastic comes in"],
            ["Weld line", "A line where two streams of plastic meet"],
            ["Sink", "A shallow dip on a face, often across from a rib"],
            ["Undercut and slide", "A shape that blocks the opening of the mold, and the moving part that forms it"],
            ["Shutoff", "Faces of the two mold halves that touch to form an opening"],
            ["Parting line", "The line where the two mold halves meet"],
            ["Warpage", "Bending of the part as it cools"],
            ["T1", "The first samples from a new mold"],
          ],
        },
      },
    ],
  },
];

export const TASKS = GUIDE.flatMap(({ tasks }) => tasks);
