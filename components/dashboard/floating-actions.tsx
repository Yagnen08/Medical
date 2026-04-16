"use client"

import { HeadphonesIcon, Grid, Smartphone } from "lucide-react"
import { MobileAppLink } from "@/components/mobile-app-link"

export function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      <button className="w-14 h-14 bg-purple-900 rounded-full text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform">
        <Grid className="w-6 h-6" />
      </button>

      <MobileAppLink>
        <button className="flex items-center justify-center w-14 h-14 bg-blue-600 rounded-full text-white shadow-xl hover:scale-110 transition-transform cursor-pointer">
          <Smartphone className="w-6 h-6" />
        </button>
      </MobileAppLink>
      
      <div className="relative group">
        <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-white text-gray-800 px-4 py-3 rounded-lg shadow-xl border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity w-52 text-sm pointer-events-none">
          <div className="absolute top-1/2 -right-2 -translate-y-1/2 border-y-8 border-y-transparent border-l-8 border-l-white"></div>
          <p className="font-bold text-gray-900">We're Online!</p>
          <p className="text-gray-500 mt-0.5">How may I help you today?</p>
        </div>
        
        <button className="w-14 h-14 bg-[#9d1b72] rounded-full text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform border-[3px] border-white ring-2 ring-gray-100">
          <HeadphonesIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}
