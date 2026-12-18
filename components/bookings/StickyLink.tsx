import { ArrowUpRight, Globe } from 'lucide-react'
import { Button } from '../ui/button'

const StickyLink = () => {
  return (
      <div className="fixed inset-x-3 bottom-3 z-20 flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3 py-2 shadow-lg sm:inset-x-auto sm:right-6 sm:bottom-5 sm:gap-3 sm:pl-4 sm:pr-2">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none">
          <Globe className="h-4 w-4 shrink-0 " />
          <div className="min-w-0 leading-tight">
            <p className="text-[10px] font-medium text-[#5F5F69]">Your booking page</p>
            <p className="truncate text-xs font-bold text-slate-900">
              creator.link/aisha
            </p>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="h-7 shrink-0 rounded-full px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          Copy
        </Button>
<Button
  size="sm"
  className="h-7 shrink-0 rounded-full bg-[#0f1115] px-3.5 text-xs font-semibold text-white hover:bg-slate-800"
>
  <ArrowUpRight className=" h-3.5 w-3.5" />
  Open
</Button>
      </div>
  )
}

export default StickyLink