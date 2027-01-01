/* The user guide. Every task is one entry; the panel on the online page shows them as they stand here.
   To change a step, change its words below. Task ids are used by links, so keep them. */

export type Task = {
  id: string;
  title: string;
  where: string; // which plan or edition the task belongs to
  intro: string;
  needs?: string[];
  steps?: { action: string; detail?: string }[];
  table?: { head: [string, string]; rows: [string, string][] };
  result?: string;
  tips?: string[];
};

export type Chapter = { title: string; tasks: Task[] };

const ALL = "All plans";
const LATER = "Desktop application, online to follow";
const ENTERPRISE = "Enterprise";

export const GUIDE: Chapter[] = [
  {
    title: "Start here",
    tasks: [
      {
        id: "how-it-works",
        title: "How Design-Prover works",
        where: ALL,
        intro:
          "Design-Prover checks a design against written rules and shows the reason for every answer. When something changes later, it checks only what the change touches.",
        steps: [
          { action: "Add your files.", detail: "A 3D CAD model, and a few tables and data sheets." },
          { action: "Run the check.", detail: "The program measures, simulates and compares with the rules." },
          { action: "Read the result.", detail: "Each requirement is met, needs a change, or waits for a value." },
          { action: "Choose an option.", detail: "Where something needs a change, the report compares up to three options." },
          { action: "Download the report.", detail: "You get a page for reading and slides you can edit." },
        ],
        result: "A clear answer that you can share with your customer, mold maker and molder.",
        tips: ["A result supports your decision. The release for production stays with your responsible engineers."],
      },
      {
        id: "choose-plan",
        title: "Choose how to use it",
        where: ALL,
        intro: "There are three ways to use Design-Prover. They use the same rules.",
        table: {
          head: ["If you want to", "Choose"],
          rows: [
            ["Check one project and download its report", "Pay per report, on the website"],
            ["Check several projects in a month", "30-day access, on the website"],
            ["Keep all files on your own computer, or plan with certified ranges", "Enterprise, the desktop application"],
          ],
        },
        tips: [
          "The website begins with the part check. Mold, molding cell and certificate follow there.",
          "Use Enterprise for export-controlled designs. They must stay off the website.",
        ],
      },
      {
        id: "prepare-files",
        title: "Prepare your files",
        where: ALL,
        intro: "For a part check you need one file. The other files are for the mold, the molding cell and the certificate.",
        table: {
          head: ["File", "Needed for, and who has it"],
          rows: [
            ["3D CAD model of the part, as STEP (.stp or .step)", "Every check. From the product designer"],
            ["Resin data sheet, as a PDF with readable text", "More exact results for your grade. From the material supplier"],
            ["3D CAD model of the mold, as STEP", "Mold check. From the mold maker"],
            ["Parts list and order data of the mold", "Mold check. From the mold designer"],
            ["Company tooling standard", "Mold check against your own limits. From the owner of the standard"],
            ["List of machines and units", "Molding cell. From the molder"],
          ],
        },
        tips: [
          "Export the part alone, as one closed solid, without the assembly around it.",
          "STEP AP242 is the best choice if your CAD system offers it.",
        ],
      },
    ],
  },
  {
    title: "Check a molded part",
    tasks: [
      {
        id: "upload-part",
        title: "Upload your CAD model",
        where: ALL,
        intro: "Start here for every new part.",
        needs: ["One STEP file of one part, 100 MB or less"],
        steps: [
          { action: "Sign in and start a new project." },
          { action: "Choose your STEP file." },
          { action: "Confirm that you may upload it.", detail: "You state that the design is not export-controlled." },
          { action: "Wait for the 3D view.", detail: "Turn the part, zoom in, and move the section to look inside." },
          { action: "Compare it with your CAD system.", detail: "Shape and size should look the same before you go on." },
        ],
        result: "Your part is in the project and ready to check.",
        tips: [
          "The full check reads parts made of flat walls at right angles, with ribs, bosses and openings. Round and free-form parts can be viewed, and their full check comes in a later version.",
          "A new CAD file is a new project.",
        ],
      },
      {
        id: "run-part-check",
        title: "Choose resin and gate, then run the check",
        where: ALL,
        intro: "The check fills the part with plastic on the computer and compares the result with the rules.",
        needs: ["A project with a 3D view", "The resin, and where the plastic enters the part"],
        steps: [
          { action: "Choose the resin.", detail: "Take the family, for example ABS or PP." },
          { action: "Choose the gate.", detail: "This is the place where the plastic enters." },
          { action: "Start the check.", detail: "It usually takes about a minute. One check runs at a time." },
          { action: "Keep the page open until the result appears." },
        ],
        result: "The number of requirements that are met, need a change, or wait for a value.",
        tips: [
          "You can try another resin or gate in the same project.",
          "Resin families use typical values. They are good for comparing designs; data of your exact grade gives firmer numbers.",
        ],
      },
      {
        id: "read-result",
        title: "Read the result",
        where: ALL,
        intro: "Every requirement has one of three answers.",
        table: {
          head: ["Answer", "What to do"],
          rows: [
            ["Met (PASS)", "Nothing. This requirement holds"],
            ["Needs a change (FAIL)", "Open the report. It names the place, the value and the limit, and compares options"],
            ["Waits for a value (UNRESOLVED)", "Add the missing value, or ask the person who has it, then run the check again"],
          ],
        },
        tips: ["“Needs a change” often has a simple answer, such as more draft or a larger gate. The options in the report show it."],
      },
      {
        id: "download-report",
        title: "Download the report",
        where: ALL,
        intro: "The report holds the findings, the options and every measured value.",
        needs: ["A finished check"],
        steps: [
          { action: "Look at the list of files you will receive." },
          { action: "Choose download.", detail: "With Pay per report, you pay at this point. With 30-day access, the download is included." },
          { action: "Save the files in your project folder." },
          { action: "Open the page first.", detail: "The summary at the top names the recommended option." },
          { action: "Use the slides for your meeting.", detail: "All texts, tables and pictures can be edited." },
        ],
        result: "A report as page and slides, the table of your part, and the tables of the options.",
        tips: ["Download within 90 days. After that the files are deleted from the website."],
      },
      {
        id: "approve-option",
        title: "Approve an option",
        where: LATER,
        intro: "An option becomes the next revision when three people agree: customer, mold maker and molder.",
        needs: ["A report with at least one option"],
        steps: [
          { action: "Compare the options side by side.", detail: "Look at requirements met, work on the mold, and cycle time." },
          { action: "Choose one option together." },
          { action: "Enter the approval of the customer, the mold maker and the molder, with names." },
          { action: "Take the approved tables over into the project." },
          { action: "Make the same change in your CAD system, and export a new STEP file." },
        ],
        result: "A new revision that everybody has agreed to.",
        tips: ["An approval belongs to the values that were seen. If one of them changes, the approval is given again."],
      },
    ],
  },
  {
    title: "Check the mold and the molding cell",
    tasks: [
      {
        id: "company-standard",
        title: "Enter your company standard",
        where: LATER,
        intro: "Do this once for each standard. Without it, the program uses a general mold standard.",
        needs: ["Your tooling standard, with page numbers"],
        steps: [
          { action: "Open the questionnaire.", detail: "It is a table that opens in any spreadsheet program. Every limit already shows its general value." },
          { action: "Fill in only the lines where your standard differs.", detail: "Enter value, unit and page. Write “off” where your standard does not ask for a rule." },
          { action: "Save it and load it into the project." },
          { action: "Read the list of differences.", detail: "It shows each value as tighter, looser, changed or switched off." },
          { action: "Confirm the list with the owner of the standard." },
        ],
        result: "Molds are now checked against your own limits.",
        tips: ["You can keep several standards, for example one for each customer. Each has its own results."],
      },
      {
        id: "check-mold",
        title: "Check a mold design",
        where: LATER,
        intro: "Find out if a mold design is ready for machining.",
        needs: ["STEP file of the mold", "Parts list, press, resin and steel data", "A company standard, or the general one"],
        steps: [
          { action: "Add the STEP file of the mold to the project." },
          { action: "Fill in the order table.", detail: "The program lists the components it found. Leave a value empty if you do not know it." },
          { action: "Press Run the pipeline." },
          { action: "Read the decision at the top of the sheet." },
          { action: "Click a finding to see its component in the 3D view." },
          { action: "Correct the design in your CAD system, and run it again.", detail: "The sheet proposes values that fit together." },
        ],
        table: {
          head: ["Decision", "Meaning"],
          rows: [
            ["Released", "Every rule holds"],
            ["Released with accepted deviations", "A named reviewer accepted the rest"],
            ["Returned", "At least one rule needs a change"],
            ["Open", "Data is missing"],
          ],
        },
        tips: ["A reviewer can accept many deviations, each for one place, with name and reason. Some need a change, such as too little steel around a cooling line."],
      },
      {
        id: "check-cell",
        title: "Check the mold on your molding machine",
        where: LATER,
        intro: "Find out if the mold fits your machine and if the cycle time works.",
        needs: ["A released mold design", "Data of your machines and units", "Target cycle time, quoted cycle time, and parts per year"],
        steps: [
          { action: "Fill in the table of your site, once.", detail: "One line for each machine, dryer, controller and temperature unit." },
          { action: "Enter the three values of the job.", detail: "Target cycle, quoted cycle, parts per year. The program can choose the rest." },
          { action: "Press Run the pipeline." },
          { action: "Read the confirmed cycle time and its reason.", detail: "For example, the thickest wall or the sprue sets the limit." },
          { action: "Use the list of requirements to compare another machine." },
        ],
        result: "A confirmed cycle with settings for the start of production, or the one decision that is still needed.",
        tips: ["Is your target shorter than the calculated cycle? A trial of at least 30 cycles can support it."],
      },
    ],
  },
  {
    title: "Certify and change",
    tasks: [
      {
        id: "release-design",
        title: "Get the certificate and release a design",
        where: LATER,
        intro: "The certificate brings part, mold, molding cell, tools and fixtures together in one result.",
        needs: ["A project where the earlier steps have passed"],
        steps: [
          { action: "Press Run the pipeline.", detail: "Every step shows passed, open or not met, and who acts next." },
          { action: "Give a decision for each chapter.", detail: "The responsible engineer enters OK or not OK, with a name." },
          { action: "Confirm the melt flow rate with the material supplier." },
          { action: "State the steps after molding.", detail: "For example piercing, assembly or checking. Or state that there are none." },
          { action: "Confirm the rules and limits for your site." },
          { action: "Release the design.", detail: "The program checks everything once more before it releases." },
        ],
        result: "A release folder with certificate, reports and tables, also as one zip file.",
      },
      {
        id: "change-design",
        title: "Make an engineering change (ECO)",
        where: LATER,
        intro: "Only what the change touches is checked again. Evidence that still applies is used again.",
        needs: ["A design with a certificate"],
        steps: [
          { action: "Change the value in the project table, or add the new STEP file.", detail: "Enter a value once. Tools and fixtures that use it follow." },
          { action: "Press Run the pipeline." },
          { action: "Read what changed.", detail: "You see values before and after, what was checked again, and what was reused." },
          { action: "Look at the findings.", detail: "Only requirements that the change touches can appear here." },
          { action: "Renew the decisions that are listed.", detail: "All other decisions stay valid." },
          { action: "Release the new revision." },
        ],
        result: "An updated certificate that continues the earlier one.",
      },
      {
        id: "go-back",
        title: "Go back, or combine two changes",
        where: LATER,
        intro: "Every certificate is kept, so you can return to an earlier one at any time.",
        steps: [
          { action: "To go back, choose the earlier certificate.", detail: "Its decisions are valid again at once." },
          { action: "To combine two changes, start both from the same certificate.", detail: "The program joins them and checks what both of them touch." },
          { action: "Decide where both changed the same value.", detail: "The program names the value and waits for you." },
        ],
        result: "One design with a clear history.",
      },
      {
        id: "verify-certificate",
        title: "Share or verify a certificate",
        where: LATER,
        intro: "A customer or auditor can check a certificate without trusting the sender.",
        steps: [
          { action: "Send the release folder, or only the record.", detail: "The record holds counts and check numbers. It contains no dimensions, names or limits." },
          { action: "The receiver opens the certificate and starts the check." },
          { action: "Compare the result.", detail: "Every value and every answer is calculated again." },
        ],
        result: "Both sides know that the certificate belongs to exactly these files.",
        tips: ["Certificates can also be verified with the Lean proof checker."],
      },
    ],
  },
  {
    title: "Enterprise",
    tasks: [
      {
        id: "install-desktop",
        title: "Install and activate the desktop application",
        where: ENTERPRISE,
        intro: "You need a Windows 11 computer with 8 GB of memory and 1 GB of free disk space. An administrator is not needed.",
        needs: ["The setup file", "Your license number"],
        steps: [
          { action: "Run the setup file, and open the application." },
          { action: "Run the installation check.", detail: "It takes the examples through every step and confirms that your installation works." },
          { action: "Enter your license number.", detail: "With internet, activation takes a few seconds." },
          { action: "Without internet, note the code of the computer.", detail: "Enter license number and code on the activation page of another computer. Save the file it gives you, and bring it back on a USB stick." },
          { action: "Open an example to get to know the steps." },
        ],
        result: "The application is ready for your own projects.",
        tips: ["Your projects are kept in a folder of their own. They stay there when you update or remove the application."],
      },
      {
        id: "certified-range",
        title: "Ask before you change: certified ranges",
        where: ENTERPRISE,
        intro: "A certified range shows how far a value can move with your existing tools. You get an answer at once, before any work begins.",
        needs: ["A design with a certificate"],
        steps: [
          { action: "Choose the value that people ask about.", detail: "For example, a flange height or the place of a hole." },
          { action: "Let the program find its range.", detail: "This takes seconds, or a few minutes when simulation is needed." },
          { action: "Open Conceptual orders, and move the slider to the new value." },
          { action: "Read the answer.", detail: "“Inside” means that the existing tools cover it. “Additional evidence” names the requirement that sets the limit." },
          { action: "Confirm the order when the change is decided.", detail: "The full check then gives the new certificate." },
        ],
        result: "A quick answer for quotes and planning, confirmed later by the full check.",
        tips: ["“Additional evidence” is not a no. The change may still work with another tool or after the full check."],
      },
    ],
  },
  {
    title: "Help",
    tasks: [
      {
        id: "fix-problems",
        title: "Solve common questions",
        where: ALL,
        intro: "Find your situation on the left, and the next step on the right.",
        table: {
          head: ["What you see", "What to do"],
          rows: [
            ["The file cannot be read", "Export it again as STEP (.stp or .step), and open the new file in your CAD system once"],
            ["The file holds several parts", "Export only the part you want to check, as one solid"],
            ["The file is too large", "Keep it at 100 MB or less. Leave out the assembly and hidden bodies"],
            ["The table cannot describe the part", "The part has round or free-form walls. You can view it; the full check comes in a later version"],
            ["A requirement waits for a value", "Open it to see which value is missing and who has it"],
            ["A data sheet cannot be read", "It is probably a scan. Use a PDF with text that you can select"],
            ["Two values contradict each other", "Compare the units first. Most cases are mm and inches, or MPa and psi"],
            ["A check is still running", "Wait for it to finish. One check runs at a time"],
          ],
        },
        tips: ["Still open? Write to support@predilyticsinc.com. Describe what you see, and leave out confidential drawings."],
      },
      {
        id: "files-privacy",
        title: "Your files and privacy",
        where: ALL,
        intro: "Where your files are depends on how you use Design-Prover.",
        table: {
          head: ["Website", "Desktop application"],
          rows: [
            ["Files are stored encrypted, in your own account", "Files stay in your project folder on your computer"],
            ["They are deleted after 90 days, or at once when you delete the project", "You decide how long to keep them"],
            ["Upload only designs that are not export-controlled", "Suited to sensitive and export-controlled work"],
          ],
        },
      },
      {
        id: "words",
        title: "Words used in Design-Prover",
        where: ALL,
        intro: "Short meanings of the words you will see most.",
        table: {
          head: ["Word", "Meaning"],
          rows: [
            ["STEP", "A 3D CAD format that most CAD systems can export"],
            ["DFM", "Design for manufacturing: is the part easy to produce?"],
            ["ECO", "Engineering change order"],
            ["Gate", "The place where the plastic enters the part"],
            ["Draft", "The small angle that lets the part leave the mold"],
            ["Evidence", "A measured, calculated or confirmed value behind an answer"],
            ["Certificate", "The record that a design meets its rules, with the evidence"],
            ["Reused", "Checked before, and not touched by the change"],
            ["Molding cell", "The machine with its dryer, controllers and cooling"],
            ["Certified range", "All values of a dimension that existing tools cover"],
          ],
        },
      },
    ],
  },
];

export const TASKS = GUIDE.flatMap(({ tasks }) => tasks);
