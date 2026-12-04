"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/shared/components/common/BrandLogo/BrandLogo";
import { Button } from "@/shared/components/common/Buttons/Button";
import { InstagramIcon } from "@/shared/components/icons/Icons";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#2D2724] text-[#EFEBE6] pt-16 pb-10 border-t border-[#443B36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        {/* Top Newsletter Card */}
        <div className="bg-[#3A332F] rounded-3xl p-6 sm:p-10 border border-[#4F4640] mb-16 shadow-floating">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 text-right">
              <span className="text-caption font-bold text-rose-light tracking-wide uppercase bg-rose-light/10 px-3 py-1 rounded-full inline-block mb-3">
                انضمي لعائلة دفا
              </span>
              <h3 className="text-h3 sm:text-h2 font-bold text-white mb-2">
                اشتركي واحصلي على خصم 10% على أول طلب!
              </h3>
              <p className="text-small text-[#B8AEA6] leading-relaxed">
                كوني أول من يعرف عن المجموعات الجديدة، العروض الحصرية، ونصائح العناية بالمولود الجديد.
              </p>
            </div>

            <div className="lg:col-span-5">
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="أدخلي بريدك الإلكتروني..."
                  required
                  className="flex-1 h-12 px-5 rounded-full bg-[#27221F] border border-[#554B44] text-white placeholder:text-[#8D827A] focus:outline-none focus:ring-2 focus:ring-rose text-small"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="bg-[#8A6F63] hover:bg-[#9B7F72] text-white h-12 px-6 whitespace-nowrap shadow-none"
                >
                  {subscribed ? "تم الاشتراك ✓" : "اشتراك"}
                </Button>
              </form>
              {subscribed && (
                <p className="text-caption text-sage-light mt-2 text-right">
                  شكراً لاشتراكك! تم إرسال كود الخصم لبريدك.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12 text-right">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <div className="mb-4">
              <BrandLogo variant="light" size="md" />
            </div>
            <p className="text-small text-[#B8AEA6] leading-relaxed mb-6 max-w-sm">
              براند مصري يهتم بتقديم أرقى بوكسات المواليد والأمهات، بخامات قطن 100% طبيعي وتغليف فاخر يليق بأجمل لحظات العمر.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#3A332F] border border-[#4F4640] flex items-center justify-center text-white hover:bg-taupe transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#3A332F] border border-[#4F4640] flex items-center justify-center text-white hover:bg-taupe transition-colors"
                aria-label="Facebook"
              >
                <span className="font-bold text-sm">f</span>
              </a>
              <a
                href="https://wa.me"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#3A332F] border border-[#4F4640] flex items-center justify-center text-white hover:bg-taupe transition-colors"
                aria-label="WhatsApp"
              >
                <span className="font-bold text-xs">WA</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-body font-bold text-white mb-4">روابط سريعة</h4>
            <ul className="space-y-2.5 text-small text-[#B8AEA6]">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#occasions" className="hover:text-white transition-colors">
                  تسوقي حسب المناسبة
                </a>
              </li>
              <li>
                <a href="#special-boxes" className="hover:text-white transition-colors">
                  بوكسات مختارة
                </a>
              </li>
              <li>
                <a href="#budget" className="hover:text-white transition-colors">
                  اختاري حسب ميزانيتك
                </a>
              </li>
              <li>
                <a href="#custom-message" className="hover:text-white transition-colors">
                  اكتبي رسالتك مجاناً
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Care & Policies */}
          <div className="lg:col-span-3">
            <h4 className="text-body font-bold text-white mb-4">خدمة العميلات</h4>
            <ul className="space-y-2.5 text-small text-[#B8AEA6]">
              <li>
                <a href="#how-to-order" className="hover:text-white transition-colors">
                  كيف تطلبين من دفا؟
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  الأسئلة الشائعة
                </a>
              </li>
              <li>
                <span className="cursor-pointer hover:text-white transition-colors">
                  سياسة الشحن والتوصيل
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-white transition-colors">
                  سياسة الاسترجاع والاستبدال
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-white transition-colors">
                  الشروط والأحكام
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="lg:col-span-2">
            <h4 className="text-body font-bold text-white mb-4">تواصلي معنا</h4>
            <ul className="space-y-3 text-small text-[#B8AEA6]">
              <li className="flex items-center gap-2">
                <span>📞</span>
                <span dir="ltr">+20 100 000 0000</span>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <span>hello@dafa.eg</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📍</span>
                <span>القاهرة، جمهورية مصر العربية</span>
              </li>
              <li className="pt-2 text-caption text-[#8D827A]">
                متاحون يومياً من 10 صباحاً إلى 10 مساءً
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Payment Badges */}
        <div className="pt-8 border-t border-[#443B36] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
          <p className="text-caption text-[#8D827A]">
            جميع الحقوق محفوظة © {new Date().getFullYear()} براند دفا (DAFA) • صُنع بكل حب في مصر 🇪🇬
          </p>

          <div className="flex items-center gap-3 text-caption text-[#8D827A]">
            <span className="bg-[#3A332F] px-2.5 py-1 rounded border border-[#4F4640]">
              دفع عند الاستلام
            </span>
            <span className="bg-[#3A332F] px-2.5 py-1 rounded border border-[#4F4640]">
              Visa / Mastercard
            </span>
            <span className="bg-[#3A332F] px-2.5 py-1 rounded border border-[#4F4640]">
              فودافون كاش
            </span>
            <span className="bg-[#3A332F] px-2.5 py-1 rounded border border-[#4F4640]">
              InstaPay
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
