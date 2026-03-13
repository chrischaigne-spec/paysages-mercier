'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { navigation } from '@/lib/data'

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const textColor = !scrolled && isHome ? 'text-white' : 'text-charcoal'
  const logoColor = !scrolled && isHome ? 'text-white' : 'text-charcoal'
  const leafColor = !scrolled && isHome ? '#C4663E' : '#1B4D4A'

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'top-3 left-4 right-4 mx-auto max-w-5xl bg-white/90 backdrop-blur-md shadow-lg rounded-full px-6 py-3'
            : 'bg-transparent px-6 py-5'
        }`}
      >
        <div className={`flex items-center justify-between ${scrolled ? '' : 'max-w-7xl mx-auto'}`}>
          {/* Logo wordmark + leaf */}
          <Link href="/" className={`flex items-center gap-2.5 font-sans font-bold text-sm tracking-[0.25em] uppercase ${logoColor} transition-colors`}>
            <motion.svg
              width="36"
              height="36"
              viewBox="300 180 450 650"
              fill="none"
              className="shrink-0"
              animate={{ rotate: [0, 4, -3, 2, 0] }}
              transition={{ duration: 4, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
            >
              <path
                d="M362.648 685.055c-3.998-8.385-8.433-16.53-12.348-24.887-29.03-61.968-43.837-121.664-19.759-188.323 19.199-53.152 56.044-90.517 106.835-115.196 31.177-15.833 64.277-20.017 97.999-27.13 38.037-8.023 78.911-22.295 109.347-47.233 18.678-15.304 30.091-31.297 30.476-55.869 34.754 87.344 43.606 188.712 6.394 276.809-24.054 56.947-67.34 99.295-124.959 121.106-18.38 6.957-30.09 8.759-48.304 13.863-37.136 10.404-71.197 32.362-86.582 69.147-10.151 24.271-12.571 61.149-2.974 85.567l-.845.601c-37.283-65.576-22.667-150.477 9.437-214.945 32.946-66.159 88.982-121.787 152.656-158.749 10.779-6.257 27.095-15.545 38.676-19.596l-.682-1.014c-14.66 3.098-30.339 8.545-44.398 13.544-66.36 23.594-128.064 68.142-166.691 127.593-26.952 41.48-46.677 94.416-44.278 144.712"
                fill={leafColor}
                className="transition-colors duration-300"
              />
            </motion.svg>
            PAYSAGES MERCIER
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium transition-colors ${textColor} hover:text-accent`}
              >
                {item.name}
                {pathname === item.href && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent"
                  />
                )}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-gradient-to-b from-accent to-[#a8553a] hover:from-[#d4714a] hover:to-accent text-white text-sm font-bold px-6 py-2.5 rounded-full transition-all shadow-md shadow-accent/20 hover:shadow-lg hover:shadow-accent/30"
            >
              Devis gratuit
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            className={`md:hidden p-2.5 -mr-2.5 ${textColor} transition-colors`}
            aria-label="Menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-white z-50 md:hidden shadow-2xl"
            >
              <div className="flex flex-col pt-20 px-6">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`py-4 text-lg font-medium border-b border-sage transition-colors ${
                      pathname === item.href ? 'text-primary' : 'text-charcoal hover:text-accent'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {pathname === item.href && (
                        <span className="w-2 h-2 rounded-full bg-accent" />
                      )}
                      {item.name}
                    </span>
                  </Link>
                ))}
                <Link
                  href="/contact"
                  className="mt-6 bg-gradient-to-b from-accent to-[#a8553a] text-white text-center font-bold px-6 py-4 rounded-full shadow-lg shadow-accent/25"
                >
                  Demander mon devis gratuit
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
