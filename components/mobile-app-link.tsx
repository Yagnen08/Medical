"use client"

import { useState, useEffect } from "react"
import { Smartphone, QrCode, Copy, Check, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

interface MobileAppLinkProps {
  children?: React.ReactNode
}

export function MobileAppLink({ children }: MobileAppLinkProps) {
  const [url, setUrl] = useState("")
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      setUrl(window.location.href)
    }
  }, [])

  const copyToClipboard = () => {
    navigator.clipboard.writeText(url)
    setCopied(true)
    toast.success("Link copied to clipboard!")
    setTimeout(() => setCopied(false), 2000)
  }

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children || (
          <div className="flex items-center gap-1 cursor-pointer group">
            <Smartphone className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-primary font-bold hover:underline">Get the App</span>
          </div>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-background/95 backdrop-blur-md border-none shadow-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            <Smartphone className="w-6 h-6 text-primary" />
            MediTrack Mobile
          </DialogTitle>
          <DialogDescription className="text-muted-foreground pt-1">
            Access your pharmacy dashboard on the go. Scan the code or copy the link to open on your mobile device.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col items-center justify-center p-6 space-y-6">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-white p-4 rounded-xl shadow-inner">
              <img 
                src={qrUrl} 
                alt="QR Code for Mobile Access" 
                className="w-48 h-48"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/10 backdrop-blur-[1px] rounded-xl">
                 <QrCode className="w-12 h-12 text-primary/20" />
              </div>
            </div>
          </div>

          <div className="w-full space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground px-1">
              <span>Mobile Access Link</span>
              <span className="text-success flex items-center gap-1">
                <Check className="w-3 h-3" /> SSL Secured
              </span>
            </div>
            <div className="flex items-center gap-2 p-1.5 bg-muted/50 rounded-lg border border-border/50">
              <Input
                readOnly
                value={url}
                className="bg-transparent border-none focus-visible:ring-0 text-sm h-8"
              />
              <Button 
                size="sm" 
                variant="ghost" 
                onClick={copyToClipboard}
                className="h-8 w-8 p-0"
              >
                {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full">
            <Button variant="outline" className="flex items-center gap-2 hover:bg-black hover:text-white transition-colors">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Play Store" className="h-4" />
              <span>Android</span>
            </Button>
            <Button variant="outline" className="flex items-center gap-2 hover:bg-black hover:text-white transition-colors">
              <ExternalLink className="w-4 h-4" />
              <span>iOS App</span>
            </Button>
          </div>
        </div>

        <div className="bg-primary/5 p-4 rounded-b-xl border-t border-primary/10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <Check className="w-5 h-5 text-primary" />
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Your credentials will be securely synced across all devices. No additional setup required.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
