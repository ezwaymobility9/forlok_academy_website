import type { Metadata } from "next";
import { EnrolForm } from "@/components/EnrolForm";
import { Openings } from "@/components/Openings";
import { CourseList, EnrolLink, HeroPicker, SelectionProvider } from "@/components/Selection";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const INCLUDED = [
  { title: "A 30-day plan", text: "A structured path, paced day by day, with weekly checkpoints." },
  { title: "One real project", text: "Working software you can show on GitHub and in interviews." },
  { title: "Mentor reviews", text: "Code reviews and guidance from working software engineers." },
  { title: "A certificate", text: "Issued by Forlok Technologies, with an ID that can be checked." },
];

const SPRINT = [
  { title: "Build for 48 hours", text: "Pick a track online, get a problem brief and build a working first version." },
  { title: "Show it live", text: "Present your prototype to engineers on demo day." },
  { title: "Get noticed", text: "Strong teams are considered for internships at Forlok." },
];

const TRACKS = [
  "Mobility and ride sharing",
  "AI agents and student productivity",
  "IoT and connected cities",
  "Open innovation",
];

export default function Home() {
  return (
    <SelectionProvider>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Build a real project in 30 days.</h1>
            <p className="lead">
              Hands-on courses in programming, AI and IoT. Each one ends with working software on your
              GitHub, reviewed by a mentor.
            </p>
            <div className="actions">
              <a className="button button-line" href="#courses">See all seven courses</a>
            </div>
          </div>
          <HeroPicker />
        </div>
      </section>

      <section className="section" id="courses">
        <div className="wrap">
          <div className="intro">
            <h2>Choose a course by what you will build</h2>
            <p>Every course is 30 days and ₹499. Any five together are ₹699.</p>
          </div>
          <CourseList />
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <div className="intro">
            <h2>What every course includes</h2>
          </div>
          <ul className="checks">
            {INCLUDED.map((i) => (
              <li key={i.title}>
                <h3>{i.title}</h3>
                <p>{i.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section navy" id="buildathon">
        <div className="wrap">
          <div className="intro">
            <h2>Forlok National Buildathon</h2>
            <p>
              A free 48-hour online sprint for students, solo or in teams of up to four. The next dates
              are not announced yet.
            </p>
          </div>
          <ol className="steps">
            {SPRINT.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="tracks">
            <h3>Tracks</h3>
            <ul>{TRACKS.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <EnrolLink topic="buildathon" className="button button-light">Get buildathon updates</EnrolLink>
        </div>
      </section>

      <section className="section" id="internships">
        <div className="wrap split">
          <div className="intro">
            <h2>Internships at Forlok</h2>
            <p>
              Interns work with the team behind eZway on real features, with a mentor. Course projects
              and buildathon entries are good evidence to apply with.
            </p>
          </div>
          <Openings />
        </div>
      </section>

      <section className="section start" id="enrol">
        <div className="wrap start-grid">
          <div className="intro">
            <h2>Request a place</h2>
            <p>
              Send your details and our coordinator will contact you with the batch dates and how to pay.
            </p>
            <p>
              Questions first? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
          <EnrolForm />
        </div>
      </section>
    </SelectionProvider>
  );
}
