'use client';

import { useState, useMemo } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { Container, SectionTitle, Card, Badge, SearchBar, Button } from '@/components/ui';
import { products } from '@/lib/data';
import { Filter, ArrowRight, ArrowLeft } from 'lucide-react';

type Category = 'all' | 'petrochemical' | 'polymer' | 'oilGas' | 'logistics';

export default function ProductsPage() {
  const t = useTranslations('products');
  const locale = useLocale();
  const isRTL = locale === 'fa';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');

  const categories: { key: Category; label: string }[] = [
    { key: 'all', label: t('all') },
    { key: 'petrochemical', label: t('petrochemical') },
    { key: 'polymer', label: t('polymer') },
    { key: 'oilGas', label: t('oilGas') },
    { key: 'logistics', label: t('logistics') },
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = searchQuery === '' || 
        product.name[locale as 'fa' | 'en'].toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description[locale as 'fa' | 'en'].toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, locale]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1920&q=80"
            alt="Industrial products"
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
                ? 'مجموعه کاملی از محصولات پتروشیمی، پلیمری و خدمات لجستیک با کیفیت بالا'
                : 'Complete collection of high-quality petrochemical, polymer products and logistics services'}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-[#0d1512] sticky top-16 md:top-20 z-30 border-b border-emerald-500/20">
        <Container>
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="w-full md:w-80">
              <SearchBar
                placeholder={t('search')}
                value={searchQuery}
                onChange={setSearchQuery}
              />
            </div>

            {/* Category Filters */}
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <Filter className="w-5 h-5 text-emerald-400 hidden md:block" />
              {categories.map((category) => (
                <button
                  key={category.key}
                  onClick={() => setSelectedCategory(category.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-accent transition-all ${
                    selectedCategory === category.key
                      ? 'bg-gradient-to-r from-emerald-600 to-cyan-600 text-white'
                      : 'bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-[#0d1512]">
        <Container>
          {/* Results Count */}
          <p className="text-emerald-200/70 mb-8">
            {isRTL 
              ? `${filteredProducts.length} محصول یافت شد`
              : `${filteredProducts.length} products found`}
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategory}-${searchQuery}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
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
                          {t(product.category)}
                        </Badge>
                      </div>
                      
                      <h3 className="text-xl font-bold text-emerald-100 mb-2 group-hover:text-emerald-300 transition-colors">
                        {product.name[locale as 'fa' | 'en']}
                      </h3>
                      
                      <p className="text-emerald-200/70 text-sm mb-4 line-clamp-2">
                        {product.description[locale as 'fa' | 'en']}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {product.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="info" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 text-emerald-400 text-sm font-accent group-hover:text-emerald-300">
                        {t('viewDetails')}
                        <ArrowIcon className="w-4 h-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-emerald-200/70 text-lg">
                {isRTL ? 'محصولی یافت نشد' : 'No products found'}
              </p>
            </motion.div>
          )}
        </Container>
      </section>
    </>
  );
}

