"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Clock, Bell, User } from "lucide-react"
import { NotificationsPanel } from "@/components/panels/notifications-panel"
import { UserAdminPanel } from "@/components/panels/user-admin-panel"

export function Header() {
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserPanel, setShowUserPanel] = useState(false)

  return (
    <>
      <header className="fixed top-0 right-0 left-56 h-16 glass-card border-b border-border/30 px-8 flex items-center justify-between z-40">
        {/* Left: Time indicator */}
        <motion.div
          className="flex items-center gap-2 text-sm text-muted-foreground"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Clock className="w-4 h-4" />
          <span>Last 12 hours</span>
        </motion.div>

        {/* Right: Actions */}
        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.button
            onClick={() => setShowNotifications(!showNotifications)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative p-2 rounded-lg hover:bg-primary/10 transition-colors"
          >
            <Bell className="w-5 h-5 text-muted-foreground" />
            <motion.span
              className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            />
          </motion.button>

          <motion.button
            onClick={() => setShowUserPanel(!showUserPanel)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-lg hover:bg-primary/10 transition-colors"
          >
            <User className="w-5 h-5 text-muted-foreground" />
          </motion.button>
        </motion.div>
      </header>

      <NotificationsPanel isOpen={showNotifications} onClose={() => setShowNotifications(false)} />
      <UserAdminPanel isOpen={showUserPanel} onClose={() => setShowUserPanel(false)} />
    </>
  )
}
