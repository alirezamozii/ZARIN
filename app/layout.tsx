import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

const estedad = localFont({
  src: './fonts/Estedad-FD.woff2',
  weight: '100 900',
  variable: '--font-display',
  display: 'swap',
});

const SITE_URL = process.env.APP_URL || 'https://zarmidas.ir';

export const viewport: Viewport = {
  themeColor: '#052b20',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'زرمیداس | نرم‌افزار هوشمند مدیریت و حسابداری طلافروشی',
    template: '%s | زرمیداس',
  },
  description:
    'زرمیداس؛ راهکار هوشمند و یکپارچه مدیریت طلافروشی و جواهری. ثبت فروش ۵ ثانیه‌ای، اتصال مستقیم به ترازوی زرگری، کدگذاری محصولات، محاسبه لحظه‌ای نرخ طلا و حسابداری دوگانه ریالی و وزنی.',
  keywords: [
    'نرم افزار طلافروشی',
    'حسابداری طلافروشی',
    'زرمیداس',
    'فاکتور طلا',
    'اتصال ترازو به نرم افزار طلافروشی',
    'محاسبه اجرت و مالیات طلا',
    'مدیریت موجودی طلا و جواهر',
    'سامانه مودیان طلافروشی',
  ],
  authors: [{ name: 'زرمیداس' }],
  creator: 'زرمیداس',
  publisher: 'زرمیداس',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'زرمیداس | نرم‌افزار هوشمند مدیریت و حسابداری طلافروشی',
    description:
      'هر فروش را در ۵ ثانیه ببندید؛ گرم به گرم. مدیریت موجودی، اتصال مستقیم به ترازو و حسابداری دوگانه ریالی و وزنی.',
    type: 'website',
    locale: 'fa_IR',
    siteName: 'زرمیداس',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'زرمیداس | نرم‌افزار هوشمند مدیریت و حسابداری طلافروشی',
    description:
      'هر فروش را در ۵ ثانیه ببندید؛ گرم به گرم. سیستم هوشمند مدیریت و حسابداری طلافروشی.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'زرمیداس',
  alternateName: 'Zarmidas',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, Windows, macOS',
  inLanguage: 'fa-IR',
  description:
    'نرم‌افزار هوشمند مدیریت طلافروشی و جواهری شامل صدور فاکتور ۵ ثانیه‌ای، اتصال مستقیم به ترازو و بارکدخوان و حسابداری دوگانه ریالی و وزنی.',
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'IRR',
    lowPrice: '19000000',
    highPrice: '69000000',
    offerCount: '4',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '5240',
  },
  publisher: {
    '@type': 'Organization',
    name: 'زرمیداس',
    url: SITE_URL,
    telephone: '+98-21-13345678',
    email: 'info@zarmidas.ir',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'میدان ولیعصر',
      addressLocality: 'تهران',
      addressCountry: 'IR',
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={estedad.variable}>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#fbf8f0] text-[#0c1f19] font-sans antialiased selection:bg-[#d9a528]/35 selection:text-[#042119]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-50 focus:rounded-full focus:bg-[#042119] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
          >
            رفتن به محتوای اصلی
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
