'use client';

import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { Container, SectionTitle, Card, Button, Badge } from '@/components/ui';
import { departments, products, stats } from '@/lib/data';
import { 
  ArrowRight, 
  ArrowLeft,
  Shield, 
  Globe, 
  Truck, 
  Award,
  Factory,
  Droplet,
  Cog,
  Mountain,
  Car,
  Cable,
  Wheat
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

export default function HomePage() {
  const t = useTranslations();
  const locale = useLocale();
  const isRTL = locale === 'fa';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const featuredProducts = products.slice(0, 6);
  const featuredDepartments = departments.slice(0, 4);

  const whyUsItems = [
    { key: 'trust', icon: Shield },
    { key: 'logistics', icon: Truck },
    { key: 'global', icon: Globe },
    { key: 'compliance', icon: Award },
  ];

  const statsData = [
    { value: stats.yearsActive, label: t('stats.yearsActive') },
    { value: stats.exportMarkets, label: t('stats.exportMarkets') },
    { value: stats.logisticsPartners, label: t('stats.logisticsPartners') },
    { value: stats.productsCount, label: t('stats.productsCount') },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=1920&q=80"
            alt="Petrochemical refinery"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f0d]/90 via-[#0a0f0d]/80 to-[#0a0f0d]" />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/30 to-cyan-900/30" />
        </div>

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge variant="success" className="mb-6">
                {isRTL ? 'از سال ۱۹۶۴' : 'Since 1964'}
              </Badge>
              
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="gradient-text">{t('hero.title')}</span>
              </h1>
              
              <p className="text-lg md:text-xl lg:text-2xl text-emerald-100/80 mb-10 leading-relaxed max-w-3xl">
                {t('hero.subtitle')}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/products">
                  <Button size="lg" icon={<ArrowIcon className="w-5 h-5" />}>
                    {t('hero.viewProducts')}
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="secondary" size="lg">
                    {t('hero.contactUs')}
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </Container>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-emerald-500/50 flex items-start justify-center p-2"
          >
            <div className="w-1.5 h-3 bg-emerald-500 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-b from-[#0a0f0d] to-[#0d1512]">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {statsData.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="glass-card p-6 md:p-8">
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                    className="block text-4xl md:text-5xl lg:text-6xl font-bold gradient-text mb-2"
                  >
                    {stat.value}+
                  </motion.span>
                  <span className="text-emerald-200/70 font-accent">{stat.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-[#0d1512]">
        <Container>
          <SectionTitle
            title={t('sections.featuredProducts')}
            subtitle={t('sections.featuredProductsDesc')}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/products/${product.slug}`}>
                  <Card className="h-full group">
                    <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name[locale as 'fa' | 'en']}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0d] to-transparent opacity-60" />
                      <Badge className="absolute top-3 ltr:left-3 rtl:right-3">
                        {t(`products.${product.category}`)}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-bold text-emerald-100 mb-2 group-hover:text-emerald-300 transition-colors">
                      {product.name[locale as 'fa' | 'en']}
                    </h3>
                    <p className="text-emerald-200/70 text-sm line-clamp-2">
                      {product.description[locale as 'fa' | 'en']}
                    </p>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products">
              <Button variant="secondary" icon={<ArrowIcon className="w-5 h-5" />}>
                {t('common.viewAll')}
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Departments Section */}
      <section className="py-20 bg-gradient-to-b from-[#0d1512] to-[#0a0f0d]">
        <Container>
          <SectionTitle
            title={t('sections.departments')}
            subtitle={t('sections.departmentsDesc')}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDepartments.map((dept, index) => {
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
                    <Card className="h-full text-center group">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center group-hover:from-emerald-500/30 group-hover:to-cyan-500/30 transition-colors">
                        <IconComponent className="w-8 h-8 text-emerald-400" />
                      </div>
                      <h3 className="text-xl font-bold text-emerald-100 mb-2 group-hover:text-emerald-300 transition-colors">
                        {dept.name[locale as 'fa' | 'en']}
                      </h3>
                      <p className="text-emerald-200/70 text-sm line-clamp-3">
                        {dept.description[locale as 'fa' | 'en']}
                      </p>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/departments">
              <Button variant="secondary" icon={<ArrowIcon className="w-5 h-5" />}>
                {t('common.viewAll')}
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Why Us Section */}
      <section className="py-20 bg-[#0a0f0d] relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-pattern opacity-30" />
        
        <Container className="relative z-10">
          <SectionTitle
            title={t('sections.whyUs')}
            subtitle={t('sections.whyUsDesc')}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUsItems.map((item, index) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full text-center">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center animate-pulse-glow">
                    <item.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-emerald-100 mb-3">
                    {t(`whyUs.${item.key}.title`)}
                  </h3>
                  <p className="text-emerald-200/70 text-sm">
                    {t(`whyUs.${item.key}.desc`)}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-900/50 to-cyan-900/50 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1920&q=80"
            alt="Container shipping"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <Container className="relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-6">
                {isRTL ? 'آماده همکاری با شما هستیم' : 'Ready to Partner with You'}
              </h2>
              <p className="text-lg text-emerald-100/80 mb-8">
                {isRTL 
                  ? 'با بیش از ۶۰ سال تجربه، آماده ارائه بهترین خدمات به شما هستیم.'
                  : 'With over 60 years of experience, we are ready to provide you with the best services.'}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact">
                  <Button size="lg" icon={<ArrowIcon className="w-5 h-5" />}>
                    {t('hero.contactUs')}
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="secondary" size="lg">
                    {t('common.readMore')}
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}

