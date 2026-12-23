"use client";

import { ChangeEvent, FocusEvent, SubmitEvent, useEffect, useState } from "react";
import FormField from "./components/FormField";
import PassCard, { Application } from "./components/PassCard";
import StrengthMeter from "./components/StrengthMeter";
import { FormValues, routes, slots, validate } from "./validate";

type Touched = Partial<Record<keyof FormValues, boolean>>;

const STORAGE_KEY = "transportApplication";

const emptyValues: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

const allTouched: Touched = {
  fullName: true,
  studentId: true,
  email: true,
  mobile: true,
  route: true,
  slot: true,
  months: true,
  password: true,
  confirmPassword: true,
  terms: true,
};

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [touched, setTouched] = useState<Touched>({});
  const [application, setApplication] = useState<Application | null>(null);

  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;
  const errorCount = Object.keys(errors).filter((name) => touched[name as keyof FormValues]).length;

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setApplication(JSON.parse(saved));
  }, []);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  function handleBlur(e: FocusEvent<HTMLInputElement | HTMLSelectElement>) {
    setTouched({ ...touched, [e.target.name]: true });
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched(allTouched);

    const submitErrors = validate(values);
    if (Object.keys(submitErrors).length > 0) return;

    const newApplication: Application = {
      fullName: values.fullName.trim(),
      studentId: values.studentId,
      route: values.route,
      slot: values.slot,
      months: Number(values.months),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(newApplication));
    setApplication(newApplication);
  }

  function handleReset() {
    localStorage.removeItem(STORAGE_KEY);
    setValues(emptyValues);
    setTouched({});
    setApplication(null);
  }

  if (application) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
        <PassCard application={application} onReset={handleReset} />
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-3xl rounded bg-white p-6 shadow-md"
      >
        <h1 className="mb-4 text-2xl font-bold">AIUB Transport Pass</h1>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            label="Full Name"
            name="fullName"
            value={values.fullName}
            placeholder="Rahim Ahmed"
            error={errors.fullName}
            touched={touched.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormField
            label="Student ID"
            name="studentId"
            value={values.studentId}
            placeholder="23-51234-1"
            error={errors.studentId}
            touched={touched.studentId}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormField
            label="AIUB Email"
            name="email"
            type="email"
            value={values.email}
            placeholder="rahim@student.aiub.edu"
            error={errors.email}
            touched={touched.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormField
            label="Mobile"
            name="mobile"
            type="tel"
            value={values.mobile}
            placeholder="01712345678"
            error={errors.mobile}
            touched={touched.mobile}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormField
            label="Route"
            name="route"
            options={routes}
            value={values.route}
            error={errors.route}
            touched={touched.route}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormField
            label="Months"
            name="months"
            type="number"
            value={values.months}
            placeholder="1 to 6"
            error={errors.months}
            touched={touched.months}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <div>
            <FormField
              label="Password"
              name="password"
              type="password"
              value={values.password}
              error={errors.password}
              touched={touched.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <StrengthMeter password={values.password} />
          </div>
          <FormField
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            value={values.confirmPassword}
            error={errors.confirmPassword}
            touched={touched.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>

        <fieldset className="mt-4">
          <legend>Pickup Slot</legend>
          <div className="flex gap-4">
            {slots.map((slot) => (
              <label key={slot} className="flex gap-2">
                <input
                  type="radio"
                  name="slot"
                  value={slot}
                  checked={values.slot === slot}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {slot}
              </label>
            ))}
          </div>
          <p className="h-5 text-sm text-red-600">{touched.slot && errors.slot}</p>
        </fieldset>

        <div>
          <label className="flex gap-2">
            <input
              type="checkbox"
              name="terms"
              checked={values.terms}
              onChange={(e) => setValues({ ...values, terms: e.target.checked })}
              onBlur={handleBlur}
            />
            I accept the transport rules
          </label>
          <p className="h-5 text-sm text-red-600">{touched.terms && errors.terms}</p>
        </div>

        <p className="h-5 text-sm text-red-600">
          {errorCount === 1 && "1 field needs attention"}
          {errorCount > 1 && `${errorCount} fields need attention`}
        </p>

        <button
          type="submit"
          disabled={!isValid}
          className={
            isValid
              ? "w-full rounded bg-blue-600 p-2 text-white hover:bg-blue-800"
              : "w-full cursor-not-allowed rounded bg-gray-400 p-2 text-white"
          }
        >
          Apply
        </button>
      </form>
    </main>
  );
}
