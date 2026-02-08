'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/routing';
import { Container, Card, Button } from '@/components/ui';
import { Mail, Lock, Eye, EyeOff, UserPlus, User } from 'lucide-react';

export default function RegisterPage() {
  const t = useTranslations('auth');
  const locale = useLocale();
  const isRTL = locale === 'fa';
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI only - no actual registration
    alert(isRTL ? 'این فقط یک نمونه UI است' : 'This is just a UI demo');
  };

  return (
    <section className="min-h-[calc(100vh-5rem)] flex items-center py-16 bg-gradient-to-b from-[#0a0f0d] to-[#0d1512]">
      <Container size="sm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="max-w-md mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center">
                <UserPlus className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                {t('register')}
              </h1>
              <p className="text-emerald-200/70 text-sm">
                {isRTL ? 'یک حساب کاربری جدید ایجاد کنید' : 'Create a new account'}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label className="block text-emerald-200 text-sm mb-2 font-accent">
                  {t('fullName')}
                </label>
                <div className="relative">
                  <User className="absolute ltr:left-3 rtl:right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-400/60" />
                  <input
                    type="text"
                    required
                    className="input-base w-full ltr:pl-10 rtl:pr-10"
                    placeholder={isRTL ? 'نام کامل خود را وارد کنید' : 'Enter your full name'}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-emerald-200 text-sm mb-2 font-accent">
                  {t('email')}
                </label>
                <div className="relative">
                  <Mail className="absolute ltr:left-3 rtl:right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-400/60" />
                  <input
                    type="email"
                    required
                    className="input-base w-full ltr:pl-10 rtl:pr-10"
                    placeholder={isRTL ? 'ایمیل خود را وارد کنید' : 'Enter your email'}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-emerald-200 text-sm mb-2 font-accent">
                  {t('password')}
                </label>
                <div className="relative">
                  <Lock className="absolute ltr:left-3 rtl:right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-400/60" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    className="input-base w-full ltr:pl-10 ltr:pr-10 rtl:pr-10 rtl:pl-10"
                    placeholder={isRTL ? 'رمز عبور' : 'Password'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute ltr:right-3 rtl:left-3 top-1/2 -translate-y-1/2 text-emerald-400/60 hover:text-emerald-400"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-emerald-200 text-sm mb-2 font-accent">
                  {t('confirmPassword')}
                </label>
                <div className="relative">
                  <Lock className="absolute ltr:left-3 rtl:right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-400/60" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    className="input-base w-full ltr:pl-10 ltr:pr-10 rtl:pr-10 rtl:pl-10"
                    placeholder={isRTL ? 'تکرار رمز عبور' : 'Confirm password'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute ltr:right-3 rtl:left-3 top-1/2 -translate-y-1/2 text-emerald-400/60 hover:text-emerald-400"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Terms Checkbox */}
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  className="w-4 h-4 mt-1 rounded border-emerald-500/50 bg-emerald-500/10 text-emerald-500 focus:ring-emerald-500"
                />
                <span className="text-sm text-emerald-200/70">
                  {isRTL 
                    ? 'با شرایط و قوانین سایت موافقم'
                    : 'I agree to the terms and conditions'}
                </span>
              </label>

              {/* Submit Button */}
              <Button type="submit" size="lg" className="w-full">
                {t('registerBtn')}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-emerald-500/20" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-[rgba(17,26,23,0.7)] text-emerald-200/50">
                  {isRTL ? 'یا' : 'or'}
                </span>
              </div>
            </div>

            {/* Login Link */}
            <p className="text-center text-emerald-200/70">
              {t('hasAccount')}{' '}
              <Link href="/auth/login" className="text-emerald-400 hover:text-emerald-300 font-bold">
                {t('loginBtn')}
              </Link>
            </p>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}

