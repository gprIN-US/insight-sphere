"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { BarChart3, Activity, Flag as Flask, Settings, Zap } from "lucide-react"

const navItems = [
  { href: "/", label: "Overview", icon: BarChart3 },
  { href: "/traces", label: "Traces", icon: Activity },
  { href: "/experiments", label: "Experiments", icon: Flask },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function MainNav() {
  const pathname = usePathname()

  return (
    <nav className="glass-card fixed left-0 top-0 h-screen w-56 border-r border-border/30 p-6 flex flex-col">
      {/* Logo */}
      <div className="mb-12">
        <Link href="/" className="flex items-center gap-3 group">
          <motion.div
            className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Zap className="w-6 h-6 text-primary-foreground" />
          </motion.div>
          <span className="gradient-text font-bold text-lg">InsightSphere</span>
        </Link>
      </div>

      {/* Navigation Items */}
      <div className="space-y-2 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <motion.div key={item.href} whileHover={{ x: 4 }}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 relative group ${
                  isActive ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary/10 rounded-lg -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
                  />
                )}
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            </motion.div>
          )
        })}
      </div>

      {/* Footer */}
      <div className="pt-6 border-t border-border/20 text-xs text-muted-foreground">
        <p>v1.0 • Real-time AI Analytics</p>
      </div>
    </nav>
  )
}
