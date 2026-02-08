'use client';

import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useParams } from 'next/navigation';
import { Container, Card, Badge, Button } from '@/components/ui';
import { departments, products } from '@/lib/data';
import { 
  Factory, 
  Droplet, 
  Cog, 
  Mountain, 
  Car, 
  Cable, 
  Wheat,
  ArrowRight,
  ArrowLeft,
  Package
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

export default function DepartmentDetailPage() {
  const t = useTranslations('departments');
  const tProducts = useTranslations('products');
  const locale = useLocale();
  const isRTL = locale === 'fa';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const params = useParams();
  const slug = params.slug as string;

  const department = departments.find((d) => d.slug === slug);
  const relatedProducts = products.filter((p) => p.departmentSlug === slug);
  const IconComponent = department ? (iconMap[department.icon] || Factory) : Factory;

  if (!department) {
    return (
      <section className="py-32">
        <Container>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-emerald-100 mb-4">
              {isRTL ? 'دپارتمان یافت نشد' : 'Department not found'}
            </h1>
            <Link href="/departments">
              <Button>{isRTL ? 'بازگشت به دپارتمان‌ها' : 'Back to Departments'}</Button>
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={department.image}
            alt={department.name[locale as 'fa' | 'en']}
            fill
            className="object-cover"
            priority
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
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center shadow-lg">
                <IconComponent className="w-8 h-8 text-white" />
              </div>
              <Badge>{isRTL ? 'دپارتمان' : 'Department'}</Badge>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text mb-6">
              {department.name[locale as 'fa' | 'en']}
            </h1>
            
            <p className="text-lg md:text-xl text-emerald-100/80 leading-relaxed">
              {department.description[locale as 'fa' | 'en']}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Department Details */}
      <section className="py-16 bg-[#0d1512]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card>
                <h2 className="text-2xl font-bold text-emerald-100 mb-4">
                  {isRTL ? 'درباره این دپارتمان' : 'About This Department'}
                </h2>
                <p className="text-emerald-200/70 leading-relaxed mb-6">
                  {department.description[locale as 'fa' | 'en']}
                </p>
                <p className="text-emerald-200/70 leading-relaxed">
                  {isRTL 
                    ? 'این دپارتمان با بهره‌گیری از تجربه بیش از ۶۰ سال فعالیت در صنعت، خدمات متنوعی را به مشتریان داخلی و بین‌المللی ارائه می‌دهد.'
                    : 'This department, leveraging over 60 years of industry experience, offers diverse services to domestic and international clients.'}
                </p>
              </Card>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden"
            >
              <Image
                src={department.image}
                alt={department.name[locale as 'fa' | 'en']}
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-[#0a0f0d]">
          <Container>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-emerald-100">
                {t('relatedProducts')}
              </h2>
              <Link href="/products">
                <Button variant="secondary" size="sm">
                  {isRTL ? 'مشاهده همه' : 'View All'}
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((product, index) => (
                <motion.div
                  key={product.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href={`/products/${product.slug}`}>
                    <Card className="h-full group">
                      <div className="relative h-40 mb-4 rounded-lg overflow-hidden">
                        <Image
                          src={product.image}
                          alt={product.name[locale as 'fa' | 'en']}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0d] to-transparent opacity-60" />
                        <Badge className="absolute top-3 ltr:left-3 rtl:right-3">
                          {tProducts(product.category)}
                        </Badge>
                      </div>
                      
                      <h3 className="text-lg font-bold text-emerald-100 mb-2 group-hover:text-emerald-300 transition-colors">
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
          </Container>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-emerald-900/30 to-cyan-900/30">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-emerald-100 mb-4">
              {isRTL ? 'سوالی دارید؟' : 'Have Questions?'}
            </h2>
            <p className="text-emerald-200/70 mb-8">
              {isRTL 
                ? 'تیم متخصص ما آماده پاسخگویی به سوالات شما در زمینه این دپارتمان است.'
                : 'Our expert team is ready to answer your questions about this department.'}
            </p>
            <Link href="/contact">
              <Button size="lg" icon={<ArrowIcon className="w-5 h-5" />}>
                {isRTL ? 'تماس با ما' : 'Contact Us'}
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

