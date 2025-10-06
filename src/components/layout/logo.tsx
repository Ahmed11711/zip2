import Link from "next/link"

export function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center space-x-2">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6B2D5C] to-[#FF6B7A] flex items-center justify-center">
        <span className="text-white font-bold text-sm">A</span>
      </div>
      <span className="font-bold text-xl text-[#6B2D5C]">ASTAR</span>
    </Link>
  )
}



