'use client';

import { useAuth } from '@/hooks/useAuth';
import { resolveMediaUrl } from '@/lib/utils';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  MessageSquare, Hash, Users, Bookmark,
  Clock, Zap, ArrowRight, TrendingUp,
} from 'lucide-react';

// ── Animation variants ────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.07 } },
};

// ── Data ──────────────────────────────────────────────────────────────────────
const QUICK_LINKS = [
  { icon: MessageSquare, label: 'Threads',   href: '/chat/threads',     color: 'bg-violet-500', ring: 'hover:ring-violet-200' },
  { icon: Hash,          label: 'Channels',  href: '/chat/directories', color: 'bg-blue-500',   ring: 'hover:ring-blue-200'   },
  { icon: Users,         label: 'People',    href: '/chat/directories', color: 'bg-teal-500',   ring: 'hover:ring-teal-200'   },
  { icon: Bookmark,      label: 'Saved',     href: '/chat/drafts',      color: 'bg-amber-500',  ring: 'hover:ring-amber-200'  },
  { icon: Clock,         label: 'Drafts',    href: '/chat/drafts',      color: 'bg-rose-500',   ring: 'hover:ring-rose-200'   },
  { icon: Zap,           label: 'Huddles',   href: '/chat/huddles',     color: 'bg-green-500',  ring: 'hover:ring-green-200'  },
];

const TIPS = [
  { emoji: '⌘', title: 'Jump anywhere',  desc: 'Press ⌘K to quickly navigate to any channel or person.' },
  { emoji: '🔔', title: 'Set a status',   desc: "Let your team know what you're up to with a custom status." },
  { emoji: '📌', title: 'Pin messages',   desc: 'Pin important messages so your team can find them easily.' },
  { emoji: '🤖', title: 'Use Slackbot',   desc: "Ask Slackbot anything — it's your personal assistant." },
];

// ── Page ──────────────────────────────────────────────────────────────────────
export default function ChatDashboard() {
  const { user } = useAuth();
  const name      = user?.display_name || user?.name || 'there';
  const avatarUrl = resolveMediaUrl(user?.avatar);
  const initial   = (user?.display_name || user?.name || 'U')[0].toUpperCase();

  const hour     = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="h-full overflow-y-auto bg-white">
      <div className="max-w-2xl mx-auto px-8 py-12 space-y-10">

        {/* ── Hero ── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex items-center gap-4"
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
            className="w-14 h-14 rounded-2xl overflow-hidden bg-violet-600 flex items-center justify-center shrink-0 shadow-lg ring-4 ring-violet-100"
          >
            {avatarUrl
              ? <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
              : <span className="text-white text-xl font-bold">{initial}</span>}
          </motion.div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 leading-tight">
              {greeting}, <span className="text-violet-600">{name}</span> 👋
            </h1>
            <p className="text-sm text-gray-400 mt-0.5">Here's what's happening in your workspace.</p>
          </div>
        </motion.div>

        {/* ── Quick links ── */}
        <motion.section variants={stagger} initial="hidden" animate="show">
          <motion.p variants={fadeUp} className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3">
            Quick access
          </motion.p>
          <div className="grid grid-cols-3 gap-2.5">
            {QUICK_LINKS.map(({ icon: Icon, label, href, color, ring }) => (
              <motion.div key={label} variants={fadeUp} transition={{ duration: 0.35 }}>
                <Link
                  href={href}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border border-gray-100 bg-white
                    hover:bg-gray-50 hover:border-gray-200 hover:shadow-md
                    ring-2 ring-transparent ${ring}
                    transition-all duration-200 group`}
                >
                  <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center shrink-0 shadow-sm`}>
                    <Icon size={14} className="text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 flex-1">{label}</span>
                  <ArrowRight size={13} className="text-gray-300 group-hover:text-gray-500 group-hover:translate-x-0.5 transition-all" />
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ── Banner ── */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 p-6 shadow-xl">
            {/* decorative blobs */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-8 -left-4 w-40 h-40 bg-white/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp size={15} className="text-white/80" />
                  <span className="text-xs font-semibold text-white/80 uppercase tracking-wide">Your workspace</span>
                </div>
                <p className="text-xl font-bold text-white">Stay connected with your team</p>
                <p className="text-sm text-white/70 mt-1 leading-relaxed max-w-xs">
                  Jump into a channel, reply to threads, or start a huddle right now.
                </p>
              </div>
              <span className="text-4xl select-none shrink-0">💬</span>
            </div>

            <div className="relative flex gap-2.5 mt-5">
              <Link href="/chat/directories"
                className="px-4 py-2 bg-white text-violet-700 text-sm font-semibold rounded-lg hover:bg-violet-50 transition-colors shadow-sm">
                Browse channels
              </Link>
              <Link href="/chat/huddles"
                className="px-4 py-2 bg-white/15 text-white text-sm font-semibold rounded-lg hover:bg-white/25 transition-colors backdrop-blur-sm">
                Start a huddle
              </Link>
            </div>
          </div>
        </motion.section>

        {/* ── Tips ── */}
        <motion.section variants={stagger} initial="hidden" animate="show">
          <motion.p variants={fadeUp} className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3">
            Tips & tricks
          </motion.p>
          <div className="grid grid-cols-2 gap-2.5">
            {TIPS.map((tip) => (
              <motion.div
                key={tip.title}
                variants={fadeUp}
                transition={{ duration: 0.35 }}
                className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all duration-200"
              >
                <span className="text-xl shrink-0 leading-none mt-0.5">{tip.emoji}</span>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{tip.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{tip.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

      </div>
    </div>
  );
}
