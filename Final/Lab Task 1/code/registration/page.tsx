import Link from "next/link";
import { MAX_CREDITS, MAX_SEATS, student } from "./data";

const rules = [
  "No duplicate: the course must not already be registered.",
  "Prerequisite: every prerequisite must be in your completed courses.",
  `Seat limit: the course must have fewer than ${MAX_SEATS} students.`,
  `Credit limit: total registered credits must not exceed ${MAX_CREDITS}.`,
];

export default function HomePage() {
  return (
    <>
      <div className="card">
        <h1>Welcome, {student.name}</h1>
        <p>Student ID: {student.id}</p>
        <p>Completed courses: {student.completed.join(", ")}</p>
      </div>
      <div className="card">
        <h2>Registration rules</h2>
        <ol>
          {rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ol>
        <Link href="/registration/register" className="btn">
          Start Registration
        </Link>
      </div>
    </>
  );
}
