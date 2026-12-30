"use client";

import { useState, type FormEvent } from "react";
import { COURSES, priceFor, rupees } from "@/lib/courses";
import { CONTACT_EMAIL } from "@/lib/site";
import { CourseChips, Total, useSelection, type Topic } from "./Selection";

type State =
  | { step: "editing"; error?: string }
  | { step: "sending" }
  | { step: "done"; reference: string; topic: Topic; courses: string[] };

export function EnrolForm() {
  const { ids, topic, setTopic } = useSelection();
  const [state, setState] = useState<State>({ step: "editing" });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (topic === "courses" && ids.length === 0) {
      return setState({ step: "editing", error: "Pick at least one course first." });
    }
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setState({ step: "sending" });
    try {
      const res = await fetch("/api/enrol", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, topic, courses: topic === "courses" ? ids : [] }),
      });
      const body = await res.json();
      if (!res.ok || !body.reference) throw new Error(body.error);
      setState({ step: "done", reference: body.reference, topic, courses: ids });
    } catch (error) {
      const message = error instanceof Error && error.message.endsWith(".") ? error.message : "";
      setState({
        step: "editing",
        error: `${message || "Your request wasn't sent."} Try again, or write to ${CONTACT_EMAIL}.`,
      });
    }
  }

  if (state.step === "done") {
    return (
      <div className="form" role="status">
        <h3>Your request is in</h3>
        <p className="reference">{state.reference}</p>
        {state.topic === "courses" ? (
          <>
            <p>
              You asked for{" "}
              {COURSES.filter((c) => state.courses.includes(c.id)).map((c) => c.short).join(", ")}. The
              fee is {rupees(priceFor(state.courses.length))}, and you have not paid anything yet.
            </p>
            <p>Our coordinator will contact you with the batch dates and how to pay.</p>
          </>
        ) : (
          <p>We will contact you when the next buildathon opens for registration.</p>
        )}
        <button type="button" className="button button-line" onClick={() => setState({ step: "editing" })}>
          Send another request
        </button>
      </div>
    );
  }

  const sending = state.step === "sending";
  return (
    <form className="form" onSubmit={submit}>
      <div className="segmented" role="group" aria-label="What is this about">
        <button type="button" aria-pressed={topic === "courses"} onClick={() => setTopic("courses")}>
          Join courses
        </button>
        <button type="button" aria-pressed={topic === "buildathon"} onClick={() => setTopic("buildathon")}>
          Buildathon updates
        </button>
      </div>
      {topic === "courses" && (
        <>
          <CourseChips />
          <Total />
        </>
      )}
      <div className="fields">
        <label htmlFor="enrol-name">
          Full name
          <input id="enrol-name" name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label htmlFor="enrol-email">
          Email
          <input id="enrol-email" name="email" type="email" autoComplete="email" maxLength={200} required />
        </label>
        <label htmlFor="enrol-phone">
          Phone or WhatsApp
          <input
            id="enrol-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            pattern="[+0-9 \-]{10,16}"
            title="A phone number with 10 to 13 digits"
            required
          />
        </label>
        <label htmlFor="enrol-college">
          College and year (optional)
          <input id="enrol-college" name="college" maxLength={200} />
        </label>
      </div>
      <label htmlFor="enrol-note">
        Anything we should know (optional)
        <textarea id="enrol-note" name="note" rows={3} maxLength={1000} />
      </label>
      {state.step === "editing" && state.error && <p className="error" role="alert">{state.error}</p>}
      <button type="submit" className="button" disabled={sending}>
        {sending ? "Sending" : "Send request"}
      </button>
      <p className="fine">
        You don&apos;t pay on this page. We use your details only to contact you about this request.
      </p>
    </form>
  );
}
