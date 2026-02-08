'use client';

import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Container, SectionTitle, Card } from '@/components/ui';
import { departments, timeline } from '@/lib/data';
import { Users, Target, Eye, Building2 } from 'lucide-react';

export default function HoldingPage() {
  const t = useTranslations('holding');
  const locale = useLocale();
  const isRTL = locale === 'fa';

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
              {isRTL 
                ? 'گروه جهانی سیرجان گستر از سال ۱۹۶۴ فعالیت خود را در جمهوری اسلامی ایران آغاز کرده است.'
                : 'Sirjan Gostar Global Group started its activities in 1964 in the Islamic Republic of Iran.'}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#0d1512]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center">
                    <Target className="w-7 h-7 text-emerald-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-emerald-100">{t('mission')}</h2>
                </div>
                <p className="text-emerald-200/70 leading-relaxed">{t('missionText')}</p>
              </Card>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center">
                    <Eye className="w-7 h-7 text-emerald-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-emerald-100">{t('vision')}</h2>
                </div>
                <p className="text-emerald-200/70 leading-relaxed">{t('visionText')}</p>
              </Card>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Organization Structure */}
      <section className="py-20 bg-gradient-to-b from-[#0d1512] to-[#0a0f0d]">
        <Container>
          <SectionTitle
            title={t('structure')}
          />

          <div className="max-w-4xl mx-auto">
            {/* Board */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <div className="inline-block glass-card px-8 py-4">
                <div className="flex items-center gap-3 justify-center">
                  <Users className="w-6 h-6 text-emerald-400" />
                  <span className="text-xl font-bold text-emerald-100">{t('board')}</span>
                </div>
              </div>
            </motion.div>

            {/* Connector Line */}
            <div className="flex justify-center mb-8">
              <div className="w-0.5 h-12 bg-gradient-to-b from-emerald-500 to-cyan-500" />
            </div>

            {/* CEO */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center mb-8"
            >
              <div className="inline-block glass-card px-8 py-4 border-emerald-500/40">
                <div className="flex items-center gap-3 justify-center">
                  <Building2 className="w-6 h-6 text-cyan-400" />
                  <span className="text-xl font-bold text-emerald-100">{t('ceo')}</span>
                </div>
              </div>
            </motion.div>

            {/* Connector Lines to Departments */}
            <div className="flex justify-center mb-8">
              <div className="w-0.5 h-12 bg-gradient-to-b from-cyan-500 to-emerald-500" />
            </div>

            {/* Horizontal Line */}
            <div className="relative mb-8">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-0.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
            </div>

            {/* Departments Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {departments.map((dept, index) => (
                <motion.div
                  key={dept.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="text-center py-4 px-3">
                    <span className="text-sm font-accent text-emerald-200">
                      {dept.name[locale as 'fa' | 'en']}
                    </span>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-[#0a0f0d]">
        <Container>
          <SectionTitle
            title={t('timeline')}
            subtitle={t('timelineDesc')}
          />

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute top-0 bottom-0 ltr:left-8 rtl:right-8 md:ltr:left-1/2 md:rtl:right-1/2 w-0.5 bg-gradient-to-b from-emerald-500 via-cyan-500 to-emerald-500" />

            {/* Timeline Events */}
            <div className="space-y-12">
              {timeline.map((event, index) => (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, x: isRTL ? (index % 2 === 0 ? -30 : 30) : (index % 2 === 0 ? 30 : -30) }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 
                      ? 'md:flex-row' 
                      : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Year Badge */}
                  <div className="absolute ltr:left-0 rtl:right-0 md:ltr:left-1/2 md:rtl:right-1/2 md:-translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center z-10 shadow-lg shadow-emerald-500/30">
                    <span className="text-white font-bold">{event.year}</span>
                  </div>

                  {/* Content Card */}
                  <div className={`ltr:ml-24 rtl:mr-24 md:ltr:ml-0 md:rtl:mr-0 md:w-[calc(50%-3rem)] ${
                    index % 2 === 0 
                      ? 'md:ltr:pr-12 md:rtl:pl-12' 
                      : 'md:ltr:pl-12 md:rtl:pr-12'
                  }`}>
                    <Card>
                      <h3 className="text-xl font-bold text-emerald-100 mb-2">
                        {event.title[locale as 'fa' | 'en']}
                      </h3>
                      <p className="text-emerald-200/70 text-sm">
                        {event.description[locale as 'fa' | 'en']}
                      </p>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

