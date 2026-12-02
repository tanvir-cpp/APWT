import Link from "next/link";
import { notFound } from "next/navigation";
import { MAX_SEATS, courseSlug, initialCourses, student } from "../../data";

export const instant = false;

export default async function CourseDetailPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const course = initialCourses.find((c) => courseSlug(c.code) === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <div className="card">
      <h1>
        {course.code} - {course.name}
      </h1>
      <p>Credits: {course.credits}</p>
      <p>Prerequisite: {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</p>
      <p>
        Seats: {course.enrolled} / {MAX_SEATS}{" "}
        {course.enrolled >= MAX_SEATS ? (
          <span className="full">FULL</span>
        ) : (
          <span className="seats">{MAX_SEATS - course.enrolled} seats left</span>
        )}
      </p>
      {missing ? (
        <p className="not-eligible">Not eligible: missing {missing}</p>
      ) : (
        <p className="eligible">Eligible</p>
      )}
      <Link href="/registration/courses">Back to courses</Link>
    </div>
  );
}
