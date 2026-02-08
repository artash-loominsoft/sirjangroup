'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Container, SectionTitle, Card, Button } from '@/components/ui';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  CheckCircle
} from 'lucide-react';

export default function ContactPage() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const isRTL = locale === 'fa';
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: t('info.address'),
      value: t('info.addressValue'),
      href: '#'
    },
    {
      icon: Phone,
      title: t('info.phone'),
      value: t('info.phoneValue'),
      href: 'tel:+982112345678'
    },
    {
      icon: Mail,
      title: t('info.email'),
      value: t('info.emailValue'),
      href: 'mailto:info@sirjangostar.com'
    },
    {
      icon: Clock,
      title: isRTL ? 'ساعات کاری' : 'Working Hours',
      value: isRTL ? 'شنبه تا چهارشنبه: ۸ صبح - ۵ عصر' : 'Sat-Wed: 8 AM - 5 PM',
      href: '#'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
            alt="Office building"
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
              {t('subtitle')}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-[#0d1512]">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <a href={item.href}>
                  <Card className="text-center h-full group">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center group-hover:from-emerald-500/30 group-hover:to-cyan-500/30 transition-colors">
                      <item.icon className="w-7 h-7 text-emerald-400" />
                    </div>
                    <h3 className="text-lg font-bold text-emerald-100 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-emerald-200/70 text-sm">
                      {item.value}
                    </p>
                  </Card>
                </a>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-gradient-to-b from-[#0d1512] to-[#0a0f0d]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <h2 className="text-2xl font-bold text-emerald-100 mb-6">
                  {isRTL ? 'ارسال پیام' : 'Send Message'}
                </h2>
                
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-emerald-100 mb-2">
                      {isRTL ? 'پیام شما ارسال شد!' : 'Message Sent!'}
                    </h3>
                    <p className="text-emerald-200/70">
                      {isRTL ? 'به زودی با شما تماس خواهیم گرفت.' : 'We will contact you soon.'}
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-emerald-200 text-sm mb-2 font-accent">
                          {t('form.name')}
                        </label>
                        <input
                          type="text"
                          required
                          className="input-base w-full"
                          placeholder={isRTL ? 'نام خود را وارد کنید' : 'Enter your name'}
                        />
                      </div>
                      <div>
                        <label className="block text-emerald-200 text-sm mb-2 font-accent">
                          {t('form.email')}
                        </label>
                        <input
                          type="email"
                          required
                          className="input-base w-full"
                          placeholder={isRTL ? 'ایمیل خود را وارد کنید' : 'Enter your email'}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-emerald-200 text-sm mb-2 font-accent">
                          {t('form.phone')}
                        </label>
                        <input
                          type="tel"
                          className="input-base w-full"
                          placeholder={isRTL ? 'شماره تماس' : 'Phone number'}
                        />
                      </div>
                      <div>
                        <label className="block text-emerald-200 text-sm mb-2 font-accent">
                          {t('form.subject')}
                        </label>
                        <input
                          type="text"
                          required
                          className="input-base w-full"
                          placeholder={isRTL ? 'موضوع پیام' : 'Message subject'}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-emerald-200 text-sm mb-2 font-accent">
                        {t('form.message')}
                      </label>
                      <textarea
                        required
                        rows={5}
                        className="input-base w-full resize-none"
                        placeholder={isRTL ? 'پیام خود را بنویسید...' : 'Write your message...'}
                      />
                    </div>
                    
                    <Button type="submit" size="lg" className="w-full" icon={<Send className="w-5 h-5" />}>
                      {t('form.send')}
                    </Button>
                  </form>
                )}
              </Card>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full">
                <h2 className="text-2xl font-bold text-emerald-100 mb-6">
                  {t('map')}
                </h2>
                <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[calc(100%-4rem)] rounded-xl overflow-hidden map-placeholder">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-emerald-500/50 mx-auto mb-4" />
                      <p className="text-emerald-200/50 font-accent">
                        {isRTL ? 'تهران، خیابان ولیعصر' : 'Tehran, Valiasr Street'}
                      </p>
                      <p className="text-emerald-200/30 text-sm mt-2">
                        {isRTL ? 'نقشه در نسخه نهایی اضافه خواهد شد' : 'Map will be added in final version'}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}

