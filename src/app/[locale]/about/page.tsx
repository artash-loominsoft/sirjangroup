'use client';

import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { Container, SectionTitle, Card, Button } from '@/components/ui';
import { 
  Heart, 
  Shield, 
  Globe, 
  Leaf,
  ArrowRight,
  ArrowLeft,
  CheckCircle
} from 'lucide-react';

export default function AboutPage() {
  const t = useTranslations('about');
  const locale = useLocale();
  const isRTL = locale === 'fa';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const values = [
    { icon: Heart, title: isRTL ? 'تعهد به کیفیت' : 'Commitment to Quality' },
    { icon: Shield, title: isRTL ? 'صداقت در معاملات' : 'Honesty in Transactions' },
    { icon: Leaf, title: isRTL ? 'احترام به محیط زیست' : 'Environmental Respect' },
    { icon: Globe, title: isRTL ? 'توسعه پایدار' : 'Sustainable Development' },
  ];

  const globalPresence = [
    { region: isRTL ? 'خاورمیانه' : 'Middle East', countries: 15 },
    { region: isRTL ? 'آسیا' : 'Asia', countries: 12 },
    { region: isRTL ? 'اروپا' : 'Europe', countries: 8 },
    { region: isRTL ? 'آفریقا' : 'Africa', countries: 5 },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
            alt="Corporate building"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f0d]/95 via-[#0a0f0d]/85 to-[#0a0f0d]" />
        </div>

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text mb-6">
              {t('title')}
            </h1>
            <p className="text-lg md:text-xl text-emerald-100/80 leading-relaxed">
              {t('storyText')}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-[#0d1512]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
                {t('story')}
              </h2>
              <p className="text-emerald-200/70 leading-relaxed mb-6">
                {t('storyText')}
              </p>
              <p className="text-emerald-200/70 leading-relaxed mb-6">
                {isRTL 
                  ? 'با بیش از شش دهه تجربه در صنعت نفت، گاز و پتروشیمی، ما به یکی از معتبرترین شرکت‌های صادراتی در منطقه تبدیل شده‌ایم.'
                  : 'With over six decades of experience in the oil, gas, and petrochemical industry, we have become one of the most reputable export companies in the region.'}
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-emerald-300">
                  <CheckCircle className="w-5 h-5" />
                  <span>{isRTL ? 'تأسیس ۱۹۶۴' : 'Founded 1964'}</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-300">
                  <CheckCircle className="w-5 h-5" />
                  <span>{isRTL ? '+۶۰ سال تجربه' : '60+ Years Experience'}</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-300">
                  <CheckCircle className="w-5 h-5" />
                  <span>{isRTL ? '+۴۰ بازار جهانی' : '40+ Global Markets'}</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=800&q=80"
                alt="Petrochemical facility"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0d]/60 to-transparent" />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-b from-[#0d1512] to-[#0a0f0d]">
        <Container>
          <SectionTitle
            title={t('values')}
            subtitle={t('valuesText')}
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center h-full">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-emerald-100">
                    {value.title}
                  </h3>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Compliance Section */}
      <section className="py-20 bg-[#0a0f0d]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1 relative aspect-[4/3] rounded-2xl overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80"
                alt="Business compliance"
                fill
                className="object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
                {t('compliance')}
              </h2>
              <p className="text-emerald-200/70 leading-relaxed mb-6">
                {t('complianceText')}
              </p>
              <ul className="space-y-3">
                {['ISO 9001:2015', 'ISO 14001:2015', 'OHSAS 18001', 'API Standards'].map((cert) => (
                  <li key={cert} className="flex items-center gap-3 text-emerald-300">
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                    {cert}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Global Presence Section */}
      <section className="py-20 bg-[#0d1512]">
        <Container>
          <SectionTitle
            title={t('global')}
            subtitle={t('globalText')}
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {globalPresence.map((item, index) => (
              <motion.div
                key={item.region}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center">
                  <span className="block text-4xl md:text-5xl font-bold gradient-text mb-2">
                    {item.countries}+
                  </span>
                  <span className="text-emerald-200/70 font-accent">
                    {item.region}
                  </span>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-900/30 to-cyan-900/30">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
                {isRTL ? 'آماده همکاری با شما هستیم' : 'Ready to Partner with You'}
              </h2>
              <p className="text-emerald-200/70 mb-8">
                {isRTL 
                  ? 'برای کسب اطلاعات بیشتر و شروع همکاری با ما تماس بگیرید.'
                  : 'Contact us for more information and to start a partnership.'}
              </p>
              <Link href="/contact">
                <Button size="lg" icon={<ArrowIcon className="w-5 h-5" />}>
                  {isRTL ? 'تماس با ما' : 'Contact Us'}
                </Button>
              </Link>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}

