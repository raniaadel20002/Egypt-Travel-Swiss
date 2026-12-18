export default function TripCardSkeleton() {
  return (
    <div className="bg-[#013E51] rounded-[28px] overflow-hidden shadow-[0px_12px_32px_0px_#013E5126] flex flex-col justify-between animate-pulse">
      <div>
        <div className="w-full h-64 sm:h-72 bg-white/10" />

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="h-4 w-24 bg-white/15 rounded-sm" />
            <div className="h-4 w-16 bg-white/15 rounded-sm" />
          </div>

          <div className="space-y-2 min-h-[60px]">
            <div className="h-6 w-3/4 bg-white/15 rounded-sm" />
            <div className="h-6 w-1/2 bg-white/15 rounded-sm" />
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="h-6 w-28 bg-white/15 rounded-sm" />
            <div className="h-5 w-24 bg-white/15 rounded-sm" />
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2 grid grid-cols-2 gap-3">
        <div className="h-12 bg-[#F7EDE1]/70 rounded-xl" />
        <div className="h-12 bg-white/10 border border-white/25 rounded-xl" />
      </div>
    </div>
  );
}
