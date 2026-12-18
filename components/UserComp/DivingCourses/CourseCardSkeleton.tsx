export default function CourseCardSkeleton() {
  return (
    <div className="bg-[#013E51] rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-[0px_8px_24px_0px_rgba(1,62,81,0.18)] flex flex-col animate-pulse">
      <div className="h-56 sm:h-64 w-full bg-white/10" />

      <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="h-4 w-24 bg-white/15 rounded-full" />
            <div className="h-4 w-16 bg-white/15 rounded-full" />
          </div>

          <div className="h-7 w-3/4 bg-white/15 rounded-md mb-3" />

          <div className="space-y-2 mb-4">
            <div className="h-3 w-full bg-white/15 rounded-sm" />
            <div className="h-3 w-5/6 bg-white/15 rounded-sm" />
          </div>

          <div className="flex flex-wrap gap-1.5 mt-3">
            <div className="h-5 w-20 bg-white/10 rounded-full" />
            <div className="h-5 w-24 bg-white/10 rounded-full" />
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between pt-4 border-t border-white/15">
            <div className="h-3 w-20 bg-white/15 rounded-sm" />
            <div className="h-7 w-24 bg-white/15 rounded-md" />
          </div>

          <div className="mt-5">
            <div className="h-10 bg-[#F7EDE1]/70 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
