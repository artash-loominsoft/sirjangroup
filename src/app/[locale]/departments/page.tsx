'use client';

import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { Container, SectionTitle, Card } from '@/components/ui';
import { departments } from '@/lib/data';
import { 
  Factory, 
  Droplet, 
  Cog, 
  Mountain, 
  Car, 
  Cable, 
  Wheat,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  factory: Factory,
  droplet: Droplet,
  cog: Cog,
  mountain: Mountain,
  car: Car,
  cable: Cable,
  wheat: Wheat,
};

export default function DepartmentsPage() {
  const t = useTranslations('departments');
  const locale = useLocale();
  const isRTL = locale === 'fa';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1920&q=80"
            alt="Industrial facility"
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
              {t('desc')}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Departments Grid */}
      <section className="py-20 bg-[#0d1512]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => {
              const IconComponent = iconMap[dept.icon] || Factory;
              return (
                <motion.div
                  key={dept.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href={`/departments/${dept.slug}`}>
                    <Card className="h-full group overflow-hidden">
                      {/* Image */}
                      <div className="relative h-48 -mx-6 -mt-6 mb-6 overflow-hidden">
                        <Image
                          src={dept.image}
                          alt={dept.name[locale as 'fa' | 'en']}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0d] to-transparent" />
                        
                        {/* Icon Badge */}
                        <div className="absolute bottom-4 ltr:left-4 rtl:right-4 w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center shadow-lg">
                          <IconComponent className="w-7 h-7 text-white" />
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold text-emerald-100 mb-3 group-hover:text-emerald-300 transition-colors">
                        {dept.name[locale as 'fa' | 'en']}
                      </h3>
                      
                      <p className="text-emerald-200/70 text-sm mb-6 line-clamp-3">
                        {dept.description[locale as 'fa' | 'en']}
                      </p>

                      <div className="flex items-center gap-2 text-emerald-400 text-sm font-accent group-hover:text-emerald-300">
                        {t('viewMore')}
                        <ArrowIcon className="w-4 h-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}

