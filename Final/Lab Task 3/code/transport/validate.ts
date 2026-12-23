export type FormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type FormErrors = Partial<Record<keyof FormValues, string>>;

export type Strength = "weak" | "medium" | "strong";

export const routes = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
export const slots = ["7:00 AM", "8:30 AM", "10:00 AM"];

export function getStrength(password: string): Strength {
  const hasUppercase = /[A-Z]/.test(password);
  const hasDigit = /\d/.test(password);

  if (password.length < 8) return "weak";
  if (hasUppercase && hasDigit) return "strong";
  return "medium";
}

export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!/^[A-Za-z ]+$/.test(values.fullName) || values.fullName.trim().length < 3) {
    errors.fullName = "Enter your full name (letters only)";
  }

  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    errors.studentId = "ID must look like 23-51234-1";
  }

  if (!/^[^\s@]+@student\.aiub\.edu$/.test(values.email)) {
    errors.email = "Use your AIUB student email";
  }

  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    errors.mobile = "Enter a valid BD mobile number";
  }

  if (!routes.includes(values.route)) {
    errors.route = "Select a route";
  }

  if (!slots.includes(values.slot)) {
    errors.slot = "Choose a pickup slot";
  }

  if (!/^[1-6]$/.test(values.months)) {
    errors.months = "Months must be 1 to 6";
  }

  if (getStrength(values.password) !== "strong") {
    errors.password = "Weak password";
  }

  if (values.confirmPassword === "" || values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!values.terms) {
    errors.terms = "You must accept the transport rules";
  }

  return errors;
}
