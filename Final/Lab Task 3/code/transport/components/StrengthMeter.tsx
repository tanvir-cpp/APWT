import { getStrength } from "../validate";

const barStyles = {
  weak: "h-2 w-1/3 rounded bg-red-500",
  medium: "h-2 w-2/3 rounded bg-yellow-400",
  strong: "h-2 w-full rounded bg-green-500",
};

export default function StrengthMeter({ password }: { password: string }) {
  if (password === "") return null;

  const strength = getStrength(password);

  return (
    <div>
      <div className="h-2 w-full rounded bg-gray-200">
        <div className={barStyles[strength]}></div>
      </div>
      <p className="text-sm">Strength: {strength}</p>
    </div>
  );
}
