type GrowthRateProps = {
  value: number; // e.g., 36
};

export default function GrowthRate({ value }: GrowthRateProps) {
  const degree = (value / 100) * 360;

  return (
    <div className="flex flex-col items-center justify-center">
      <div
        className="relative flex items-center justify-center w-32 h-32 rounded-full"
        style={{
          background: `conic-gradient(#f87171 ${degree}deg, #1f1f1f ${degree}deg)`,
        }}
      >
        <div className="absolute w-24 h-24 bg-black rounded-full flex flex-col items-center justify-center text-white">
          <span className="text-xl font-semibold">{value}%</span>
          <span className="text-xs text-gray-400">Growth rate</span>
        </div>
      </div>
    </div>
  );
}
