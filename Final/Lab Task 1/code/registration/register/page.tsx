"use client";

import { useState } from "react";
import { Course, MAX_CREDITS, MAX_SEATS, initialCourses, student } from "../data";

type Message = { text: string; type: "success" | "error" } | null;

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

function CourseRow({ course, onTake }: CourseRowProps) {
  const isFull = course.enrolled >= MAX_SEATS;

  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>
      <td>
        {course.enrolled} / {MAX_SEATS}{" "}
        {isFull ? (
          <span className="full">FULL</span>
        ) : (
          <span className="seats">{MAX_SEATS - course.enrolled} seats left</span>
        )}
      </td>
      <td>
        <button className="btn" onClick={() => onTake(course.code)}>
          Take
        </button>
      </td>
    </tr>
  );
}

function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <div className="card">
      <h2>Registered Courses</h2>
      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        registered.map((c) => (
          <div key={c.code} className="registered-item">
            <span>
              {c.code} - {c.name} ({c.credits} cr)
            </span>
            <button className="btn drop" onClick={() => onDrop(c.code)}>
              Drop
            </button>
          </div>
        ))
      )}
      <p className="total">
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function fail(text: string) {
    setMessage({ text, type: "error" });
  }

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    if (registered.some((r) => r.code === code)) {
      fail(`You have already taken ${course.code}.`);
      return;
    }

    if (!course.prereq.every((p) => student.completed.includes(p))) {
      const missing = course.prereq.find((p) => !student.completed.includes(p));
      fail(`Cannot take ${course.code}. Prerequisite not completed: ${missing}.`);
      return;
    }

    if (course.enrolled >= MAX_SEATS) {
      fail(`${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`);
      return;
    }

    if (totalCredits + course.credits > MAX_CREDITS) {
      fail(`Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`);
      return;
    }

    setRegistered([...registered, course]);
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setMessage({ text: `${course.code} registered successfully.`, type: "success" });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage(null);
  }

  return (
    <>
      <h1>Register Courses</h1>
      <div className={`message ${message ? message.type : "empty"}`}>
        {message ? message.text : "No messages yet."}
      </div>
      <div className="layout">
        <table className="table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Credits</th>
              <th>Prerequisite</th>
              <th>Seats</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <CourseRow key={c.code} course={c} onTake={handleTake} />
            ))}
          </tbody>
        </table>
        <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={handleDrop} />
      </div>
    </>
  );
}
