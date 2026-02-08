'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    const newLocale = locale === 'fa' ? 'en' : 'fa';
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleLocale}
      className="flex items-center gap-2 px-3 py-2 rounded-lg border border-emerald-500/30 hover:bg-emerald-500/10 transition-colors"
      aria-label={locale === 'fa' ? 'Switch to English' : 'تغییر به فارسی'}
    >
      <Globe className="w-4 h-4 text-emerald-400" />
      <span className="text-sm font-accent text-emerald-300">
        {locale === 'fa' ? 'EN' : 'فا'}
      </span>
    </motion.button>
  );
}

