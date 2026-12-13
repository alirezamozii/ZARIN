import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock, Diamond } from 'lucide-react';
import { ContactForm, CopyInfoButton } from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'تماس با ما و پشتیبانی ۲۴ ساعته',
  description:
    'ارتباط مستقیم با واحد فروش و پشتیبانی ۲۴ ساعته زرمیداس در تهران، میدان ولیعصر — تلفن ۰۲۱-۱۳۳۴۵۶۷۸ و ایمیل info@zarmidas.ir.',
};

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="text-center max-w-2xl mx-auto space-y-4">
          <p className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#9d6f0d]">
            <Diamond className="h-4 w-4 text-[#c48e1a]" aria-hidden="true" />
            <span>همیشه در دسترس شما</span>
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-[#083d2f]">
            تماس با <span className="gold-text-gradient">زرمیداس</span>
          </h1>
          <p className="text-base leading-8 text-[#465e55]">
            تیم مشاوره و پشتیبانی تخصصی ما ۷ روز هفته و ۲۴ ساعته پاسخگوی سوالات فنی، استقرار و فروش شماست.
          </p>
        </header>

        <div id="channels" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl emerald-surface p-7 text-white space-y-5">
              <h2 className="text-lg font-black text-[#f3cf68]">راه‌های ارتباطی مستقیم</h2>

              <div className="space-y-3.5 text-sm">
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-[#f3cf68] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-white/70">تلفن پشتیبانی و فروش</p>
                      <p dir="ltr" className="font-bold tabular-nums">۰۲۱-۱۳۳۴۵۶۷۸</p>
                    </div>
                  </div>
                  <CopyInfoButton value="02113345678" label="شماره تلفن" />
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#f3cf68] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-white/70">پست الکترونیک</p>
                      <p dir="ltr" className="font-mono text-xs sm:text-sm">info@zarmidas.ir</p>
                    </div>
                  </div>
                  <CopyInfoButton value="info@zarmidas.ir" label="نشانی ایمیل" />
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-white/10 px-4 py-3">
                  <MapPin className="mt-0.5 h-5 w-5 text-[#f3cf68] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-white/70">دفتر مرکزی</p>
                    <p className="font-semibold">تهران، میدان ولیعصر، برج فناوری زرین، طبقه ۶</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-white/10 px-4 py-3">
                  <Clock className="mt-0.5 h-5 w-5 text-[#f3cf68] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-white/70">ساعات پاسخگویی</p>
                    <p className="font-semibold">پشتیبانی آنلاین و تلفنی: ۲۴ ساعته در ۷ روز هفته</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ticket Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
