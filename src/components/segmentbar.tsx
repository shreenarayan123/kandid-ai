export function SegmentedBar({ step }: { step: number }) {
  return (
    <div className="flex gap-1">
      {[78, 83, 90, 95].map(i => (
        <div
          key={i}
          className={`h-4 w-1 rounded ${i <= step ? "bg-green-500" : "bg-gray-300"}`}
        />
      ))}
    </div>
  )
}
