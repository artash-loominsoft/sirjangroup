'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Container } from '../ui/Container';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube,
  Mail,
  Phone,
  MapPin,
  Send
} from 'lucide-react';

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

const quickLinks = [
  { href: '/holding', key: 'holding' },
  { href: '/products', key: 'products' },
  { href: '/departments', key: 'departments' },
  { href: '/about', key: 'about' },
  { href: '/contact', key: 'contact' },
];

export function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tContact = useTranslations('contact.info');
  const locale = useLocale();
  const isRTL = locale === 'fa';
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0f0d] border-t border-emerald-500/20 pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                <span className="text-white font-bold text-xl">SG</span>
              </div>
              <h3 className="text-xl font-bold gradient-text">
                {isRTL ? 'سیرجان گستر' : 'Sirjan Gostar'}
              </h3>
            </div>
            <p className="text-emerald-200/70 text-sm leading-relaxed mb-6">
              {t('aboutText')}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-500/40 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-emerald-100 mb-6">{t('quickLinks')}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    className="text-emerald-200/70 hover:text-emerald-300 transition-colors text-sm font-accent"
                  >
                    {tNav(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-emerald-100 mb-6">{t('contact')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span className="text-emerald-200/70 text-sm">{tContact('addressValue')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <a href="tel:+982112345678" className="text-emerald-200/70 hover:text-emerald-300 text-sm" dir="ltr">
                  {tContact('phoneValue')}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <a href="mailto:info@sirjangostar.com" className="text-emerald-200/70 hover:text-emerald-300 text-sm">
                  {tContact('emailValue')}
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold text-emerald-100 mb-6">{t('newsletter')}</h4>
            <p className="text-emerald-200/70 text-sm mb-4">
              {isRTL ? 'برای دریافت آخرین اخبار و محصولات عضو شوید' : 'Subscribe for latest news and products'}
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder={t('newsletterPlaceholder')}
                className="input-base flex-1 text-sm py-2"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white rounded-lg hover:from-emerald-500 hover:to-cyan-500 transition-all"
                aria-label={t('subscribe')}
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-emerald-500/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-emerald-200/50 text-sm">
              © {currentYear} {isRTL ? 'گروه جهانی سیرجان گستر' : 'Sirjan Gostar Global Group'}. {t('rights')}.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="text-emerald-200/50 hover:text-emerald-300 text-sm">
                {isRTL ? 'حریم خصوصی' : 'Privacy Policy'}
              </Link>
              <Link href="/terms" className="text-emerald-200/50 hover:text-emerald-300 text-sm">
                {isRTL ? 'شرایط استفاده' : 'Terms of Service'}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

