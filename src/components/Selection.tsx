"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { COURSES, PASS_PRICE, PASS_SIZE, priceFor, rupees } from "@/lib/courses";

export type Topic = "courses" | "buildathon";

type Selection = {
  ids: string[];
  full: boolean;
  toggle: (id: string) => void;
  topic: Topic;
  setTopic: (topic: Topic) => void;
};

const SelectionContext = createContext<Selection | null>(null);

export function SelectionProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [topic, setTopic] = useState<Topic>("courses");
  const toggle = (id: string) =>
    setIds((now) =>
      now.includes(id) ? now.filter((x) => x !== id) : now.length < PASS_SIZE ? [...now, id] : now,
    );
  return (
    <SelectionContext.Provider value={{ ids, full: ids.length >= PASS_SIZE, toggle, topic, setTopic }}>
      {children}
    </SelectionContext.Provider>
  );
}

export function useSelection() {
  const value = useContext(SelectionContext);
  if (!value) throw new Error("useSelection needs a SelectionProvider");
  return value;
}

export function CourseChips() {
  const { ids, full, toggle } = useSelection();
  return (
    <div className="chip-row" role="group" aria-label="Courses">
      {COURSES.map((c) => {
        const on = ids.includes(c.id);
        return (
          <button
            key={c.id}
            type="button"
            className="chip"
            aria-pressed={on}
            disabled={full && !on}
            onClick={() => toggle(c.id)}
          >
            {c.short}
          </button>
        );
      })}
    </div>
  );
}

function advice(count: number) {
  if (count === 0) return `Each course is ₹499. Any ${PASS_SIZE} together are ${rupees(PASS_PRICE)}.`;
  if (count === 1) return `Add four more and pay ${rupees(PASS_PRICE)} for all ${PASS_SIZE}.`;
  if (count < PASS_SIZE)
    return `The ${PASS_SIZE}-course pass costs less, at ${rupees(PASS_PRICE)}. You can add ${PASS_SIZE - count} more.`;
  return "This is the 5-course pass. Remove one to swap it for another.";
}

export function Total() {
  const { ids } = useSelection();
  const n = ids.length;
  return (
    <div className="total" aria-live="polite">
      <p>
        <span>{n === 0 ? "No courses picked yet" : `${n} ${n === 1 ? "course" : "courses"}`}</span>
        <b>{rupees(priceFor(n))}</b>
      </p>
      <p>{advice(n)}</p>
    </div>
  );
}

/** Jumps to the form with the right tab open. */
export function EnrolLink({ topic, className, children }: { topic: Topic; className: string; children: ReactNode }) {
  const { setTopic } = useSelection();
  return (
    <a className={className} href="#enrol" onClick={() => setTopic(topic)}>
      {children}
    </a>
  );
}

export function HeroPicker() {
  return (
    <section className="panel" aria-labelledby="picker-title">
      <h2 id="picker-title">Pick your courses</h2>
      <CourseChips />
      <Total />
      <EnrolLink topic="courses" className="button">Request a place</EnrolLink>
    </section>
  );
}

export function CourseList() {
  const { ids, full, toggle } = useSelection();
  return (
    <ul className="courses">
      {COURSES.map((c) => {
        const on = ids.includes(c.id);
        return (
          <li key={c.id} data-on={on}>
            <div>
              <h3>{c.title}</h3>
              <p className="fine">{c.level}</p>
              <p>{c.description}</p>
            </div>
            <div>
              <p className="fine">You build</p>
              <p className="project">{c.project}</p>
              <p className="fine">{c.tools.join(", ")}</p>
            </div>
            <button
              type="button"
              className="button button-line"
              aria-pressed={on}
              aria-label={`${on ? "Remove" : "Add"} ${c.title}`}
              disabled={full && !on}
              onClick={() => toggle(c.id)}
            >
              {on ? "Remove" : "Add"}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
