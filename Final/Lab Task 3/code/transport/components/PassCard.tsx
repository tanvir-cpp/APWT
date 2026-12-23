export type Application = {
  fullName: string;
  studentId: string;
  route: string;
  slot: string;
  months: number;
};

type PassCardProps = {
  application: Application;
  onReset: () => void;
};

const FEE_PER_MONTH = 1500;

export default function PassCard({ application, onReset }: PassCardProps) {
  const totalFee = FEE_PER_MONTH * application.months;

  return (
    <div className="w-full max-w-md rounded border-t-8 border-green-500 bg-white p-6 shadow-md">
      <h1 className="mb-4 text-2xl font-bold">Transport Pass Confirmed</h1>

      <div>
        <p>Name: {application.fullName}</p>
        <p>Student ID: {application.studentId}</p>
        <p>Route: {application.route}</p>
        <p>Pickup Slot: {application.slot}</p>
        <p>Months: {application.months}</p>
      </div>

      <p className="mt-4 text-xl font-bold">Total Fee: {totalFee} Tk</p>

      <button
        type="button"
        onClick={onReset}
        className="mt-4 w-full rounded bg-blue-600 p-2 text-white hover:bg-blue-800"
      >
        Apply again
      </button>
    </div>
  );
}
