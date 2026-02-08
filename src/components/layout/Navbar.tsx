'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, LogIn, ChevronDown } from 'lucide-react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SearchBar } from '../ui/SearchBar';
import { Container } from '../ui/Container';

const navItems = [
  { href: '/', key: 'home' },
  { href: '/holding', key: 'holding' },
  { href: '/products', key: 'products' },
  { href: '/departments', key: 'departments' },
  { href: '/about', key: 'about' },
  { href: '/contact', key: 'contact' },
];

export function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const isRTL = locale === 'fa';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0f0d]/80 backdrop-blur-xl border-b border-emerald-500/20">
      <Container>
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg md:text-xl">SG</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg md:text-xl font-bold gradient-text">
                {isRTL ? 'سیرجان گستر' : 'Sirjan Gostar'}
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="px-4 py-2 text-sm font-accent text-emerald-100 hover:text-emerald-300 hover:bg-emerald-500/10 rounded-lg transition-colors"
              >
                {t(item.key)}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Search */}
            <div className="hidden md:block">
              <SearchBar
                placeholder={t('search')}
                expandable
              />
            </div>

            {/* Language Switcher */}
            <LanguageSwitcher />

            {/* Login Button */}
            <Link
              href="/auth/login"
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white rounded-lg hover:from-emerald-500 hover:to-cyan-500 transition-all font-accent text-sm"
            >
              <LogIn className="w-4 h-4" />
              {t('login')}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-emerald-500/10 transition-colors"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? (
                <X className="w-6 h-6 text-emerald-400" />
              ) : (
                <Menu className="w-6 h-6 text-emerald-400" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#0d1512]/95 backdrop-blur-xl border-t border-emerald-500/20"
          >
            <Container>
              <div className="py-4 space-y-2">
                {/* Mobile Search */}
                <div className="pb-4 border-b border-emerald-500/20">
                  <SearchBar placeholder={t('search')} />
                </div>

                {/* Mobile Nav Items */}
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 text-emerald-100 hover:text-emerald-300 hover:bg-emerald-500/10 rounded-lg transition-colors font-accent"
                    >
                      {t(item.key)}
                    </Link>
                  </motion.div>
                ))}

                {/* Mobile Login */}
                <motion.div
                  initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.05 }}
                  className="pt-4 border-t border-emerald-500/20"
                >
                  <Link
                    href="/auth/login"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white rounded-lg font-accent"
                  >
                    <LogIn className="w-5 h-5" />
                    {t('login')}
                  </Link>
                </motion.div>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

