"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Search, X } from "lucide-react";
import { GUIDE, TASKS } from "../guide";
import type { Task } from "../guide";
import styles from "./Online.module.css";

/* Everything a visitor might search for in a task, in one line. */
const wordsOf = (task: Task) =>
  [
    task.title,
    task.intro,
    ...(task.needs ?? []),
    ...(task.steps ?? []).flatMap(({ action, detail }) => [action, detail ?? ""]),
    ...(task.table?.rows ?? []).flat(),
    ...(task.tips ?? []),
  ]
    .join(" ")
    .toLowerCase();

function TaskList({ onTask }: { onTask: (id: string) => void }) {
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase();
  const chapters = GUIDE.map(({ title, tasks }) => ({
    title,
    tasks: tasks.filter((task) => wordsOf(task).includes(words)),
  })).filter(({ tasks }) => tasks.length);

  return (
    <>
      <label className={styles.search}>
        <Search size={20} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Find a task"
          aria-label="Find a task in the guide"
        />
      </label>

      <div role="status">
        {!chapters.length && (
          <p>No task matches “{query.trim()}”. Try a shorter word, such as “mold” or “report”.</p>
        )}
      </div>

      {chapters.map(({ title, tasks }) => (
        <div key={title} className={styles.chapter}>
          <h3>{title}</h3>
          <ul>
            {tasks.map(({ id, title: name }) => (
              <li key={id}>
                <button type="button" onClick={() => onTask(id)}>
                  {name}
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

function TaskSteps({ task, onTask }: { task: Task; onTask: (id: string) => void }) {
  const { title, where, intro, needs, steps, table, result, tips } = task;
  const next = TASKS[TASKS.indexOf(task) + 1];

  return (
    <article className={styles.task}>
      <p className={styles.where}>{where}</p>
      <h3>{title}</h3>
      <p>{intro}</p>

      {needs && (
        <>
          <h4>You need</h4>
          <ul className={styles.needs}>
            {needs.map((need) => (
              <li key={need}>{need}</li>
            ))}
          </ul>
        </>
      )}

      {steps && (
        <>
          <h4>Steps</h4>
          <ol className={styles.path}>
            {steps.map(({ action, detail }) => (
              <li key={action}>
                <strong>{action}</strong> {detail}
              </li>
            ))}
          </ol>
        </>
      )}

      {table && (
        <table>
          <thead>
            <tr>
              <th scope="col">{table.head[0]}</th>
              <th scope="col">{table.head[1]}</th>
            </tr>
          </thead>
          <tbody>
            {table.rows.map(([first, second]) => (
              <tr key={first}>
                <td>{first}</td>
                <td>{second}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {result && (
        <p className={styles.result}>
          <strong>Result</strong> {result}
        </p>
      )}

      {tips && (
        <>
          <h4>Good to know</h4>
          <ul className={styles.needs}>
            {tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </>
      )}

      {next && (
        <button type="button" className={styles.next} onClick={() => onTask(next.id)}>
          <span>
            Next: <strong>{next.title}</strong>
          </span>
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      )}
    </article>
  );
}

export default function GuidePanel({
  open,
  task,
  onTask,
  onClose,
}: {
  open: boolean;
  task: string | null; // null shows the list of all tasks
  onTask: (id: string | null) => void;
  onClose: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const current = TASKS.find(({ id }) => id === task);

  // a new task starts at its top, and readers who listen hear where they are
  useEffect(() => {
    if (!open) return;
    body.current?.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }, [open, task]);

  return (
    <aside id="user-guide" className={styles.panel} aria-labelledby="guide-title" hidden={!open}>
      <div className={styles.panelHead}>
        {current && (
          <button type="button" onClick={() => onTask(null)} className={styles.back}>
            <ArrowLeft size={20} aria-hidden="true" />
            All tasks
          </button>
        )}
        <h2 id="guide-title" ref={heading} tabIndex={-1}>
          User guide
        </h2>
        <button type="button" onClick={onClose} className={styles.close} aria-label="Close user guide">
          <X size={22} aria-hidden="true" />
        </button>
      </div>
      <div ref={body} className={styles.panelBody}>
        {current ? <TaskSteps key={current.id} task={current} onTask={onTask} /> : <TaskList onTask={onTask} />}
      </div>
    </aside>
  );
}
