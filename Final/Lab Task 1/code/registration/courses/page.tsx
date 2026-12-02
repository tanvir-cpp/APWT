import Link from "next/link";
import { MAX_SEATS, courseSlug, initialCourses } from "../data";

export default function CoursesPage() {
  return (
    <>
      <h1>Offered Courses</h1>
      <table className="table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
          </tr>
        </thead>
        <tbody>
          {initialCourses.map((c) => (
            <tr key={c.code}>
              <td>
                <Link href={`/registration/courses/${courseSlug(c.code)}`}>{c.code}</Link>
              </td>
              <td>{c.name}</td>
              <td>{c.credits}</td>
              <td>{c.prereq.length > 0 ? c.prereq.join(", ") : "None"}</td>
              <td>
                {c.enrolled} / {MAX_SEATS}{" "}
                {c.enrolled >= MAX_SEATS ? (
                  <span className="full">FULL</span>
                ) : (
                  <span className="seats">{MAX_SEATS - c.enrolled} seats left</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
