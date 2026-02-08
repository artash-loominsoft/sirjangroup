'use client';

import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useParams } from 'next/navigation';
import { Container, Card, Badge, Button } from '@/components/ui';
import { products, departments } from '@/lib/data';
import { ArrowRight, ArrowLeft, Package, Tag, Building2 } from 'lucide-react';

export default function ProductDetailPage() {
  const t = useTranslations('products');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const isRTL = locale === 'fa';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  const params = useParams();
  const slug = params.slug as string;

  const product = products.find((p) => p.slug === slug);
  const relatedProducts = products.filter(
    (p) => p.category === product?.category && p.slug !== slug
  ).slice(0, 3);
  const department = product?.departmentSlug 
    ? departments.find((d) => d.slug === product.departmentSlug)
    : null;

  if (!product) {
    return (
      <section className="py-32">
        <Container>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-emerald-100 mb-4">
              {isRTL ? 'محصول یافت نشد' : 'Product not found'}
            </h1>
            <Link href="/products">
              <Button>{isRTL ? 'بازگشت به محصولات' : 'Back to Products'}</Button>
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <>
      {/* Product Hero */}
      <section className="py-16 md:py-24 bg-[#0d1512]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden"
            >
              <Image
                src={product.image}
                alt={product.name[locale as 'fa' | 'en']}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0d]/60 to-transparent" />
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-4">{t(product.category)}</Badge>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-6">
                {product.name[locale as 'fa' | 'en']}
              </h1>

              <p className="text-lg text-emerald-200/80 leading-relaxed mb-8">
                {product.description[locale as 'fa' | 'en']}
              </p>

              {/* Tags */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="w-5 h-5 text-emerald-400" />
                  <span className="text-emerald-100 font-bold">{t('tags')}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="info">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Department Link */}
              {department && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-3">
                    <Building2 className="w-5 h-5 text-emerald-400" />
                    <span className="text-emerald-100 font-bold">
                      {isRTL ? 'دپارتمان مرتبط' : 'Related Department'}
                    </span>
                  </div>
                  <Link href={`/departments/${department.slug}`}>
                    <Card className="inline-block hover:border-emerald-500/50">
                      <span className="text-emerald-300">
                        {department.name[locale as 'fa' | 'en']}
                      </span>
                    </Card>
                  </Link>
                </div>
              )}

              {/* CTA */}
              <div className="flex flex-wrap gap-4">
                <Link href="/contact">
                  <Button size="lg" icon={<Package className="w-5 h-5" />}>
                    {isRTL ? 'درخواست قیمت' : 'Request Quote'}
                  </Button>
                </Link>
                <Link href="/products">
                  <Button variant="secondary" size="lg">
                    {isRTL ? 'مشاهده همه محصولات' : 'View All Products'}
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-[#0a0f0d]">
          <Container>
            <h2 className="text-2xl md:text-3xl font-bold text-emerald-100 mb-8">
              {isRTL ? 'محصولات مرتبط' : 'Related Products'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((relProduct, index) => (
                <motion.div
                  key={relProduct.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href={`/products/${relProduct.slug}`}>
                    <Card className="h-full group">
                      <div className="relative h-40 mb-4 rounded-lg overflow-hidden">
                        <Image
                          src={relProduct.image}
                          alt={relProduct.name[locale as 'fa' | 'en']}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <h3 className="text-lg font-bold text-emerald-100 group-hover:text-emerald-300 transition-colors">
                        {relProduct.name[locale as 'fa' | 'en']}
                      </h3>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}

