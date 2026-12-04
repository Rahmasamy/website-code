import React from "react";
import { SectionHeader } from "@/shared/components/common/Cards/SectionHeader";
import { InstagramIcon } from "@/shared/components/icons/Icons";

interface InstagramPost {
  id: string;
  tag: string;
  caption: string;
  likes: string;
  imageUrl: string;
}

const instagramPosts: InstagramPost[] = [
  {
    id: "post-1",
    tag: "@dafa.eg",
    caption: "تجهيز بوكس استقبال الأمير الجديد 🤍 خامات قطن بيور مريحة جداً",
    likes: "420",
    imageUrl: "/images/hero-box.jpg",
  },
  {
    id: "post-2",
    tag: "@dafa.eg",
    caption: "بوكس تدليل واسترخاء الأم: وقتك الخاص للراحة والاستجمام 🌿",
    likes: "580",
    imageUrl: "/images/mom-pamper-box.jpg",
  },
  {
    id: "post-3",
    tag: "@dafa.eg",
    caption: "شريط الستان الملكي وكارت الإهداء المكتوب بالحب ✨",
    likes: "890",
    imageUrl: "/images/luxury-ribbon-packaging.jpg",
  },
  {
    id: "post-4",
    tag: "@dafa.eg",
    caption: "ألوان دفا الهادئة: خيارات تناسب جميع الميزانيات والمناسبات 🎁",
    likes: "340",
    imageUrl: "/images/stacked-boxes-lifestyle.jpg",
  },
  {
    id: "post-5",
    tag: "@dafa.eg",
    caption: "تفاصيل صغيرة تصنع فرقاً كبيراً: خامات معتمدة طبياً لبشرة طفلك 🧸",
    likes: "610",
    imageUrl: "/images/baby-essentials-flatlay.jpg",
  },
  {
    id: "post-6",
    tag: "@dafa.eg",
    caption: "شكراً لكل أم سمحت لنا نكون جزء من فرحتها بالبيبي الجديد 👶",
    likes: "950",
    imageUrl: "/images/hero-box.jpg",
  },
];

export function InstagramSection() {
  return (
    <section id="instagram" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        {/* Section Header */}
        <SectionHeader
          tag="شاركينا اللحظة"
          tagVariant="rose"
          title="من إنستجرام دفا"
          subtitle="تابعينا على @dafa.eg وشاركينا صور بوكسات دفا مع طفلك لتصبحي جزءاً من عائلتنا"
          className="mb-12"
        />

        {/* 6 Grid Photos with real uploaded lifestyle photography */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl border border-border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-card hover:-translate-y-1 shadow-xs bg-white"
            >
              {/* Actual Image */}
              <img
                src={post.imageUrl}
                alt={post.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Instagram Icon Badge */}
              <div className="absolute top-2.5 left-2.5 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm text-taupe-dark flex items-center justify-center shadow-xs">
                <InstagramIcon size={14} />
              </div>

              {/* Hover Overlay with caption */}
              <div className="absolute inset-0 bg-taupe-dark/90 text-white p-3.5 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-right">
                <div className="flex items-center justify-between">
                  <InstagramIcon size={16} className="text-rose-light" />
                  <span className="text-caption font-semibold">❤️ {post.likes}</span>
                </div>
                <p className="text-[11px] leading-relaxed line-clamp-3">
                  {post.caption}
                </p>
                <span className="text-[10px] text-rose-light font-medium">
                  عرض المنشور ↗
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Follow on Instagram Button */}
        <div className="text-center mt-10">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 h-11 px-6 rounded-full bg-white border border-border text-charcoal font-semibold text-small hover:border-taupe-dark hover:text-taupe-dark transition-all shadow-xs"
          >
            <InstagramIcon size={18} className="text-taupe" />
            <span>تابعي حسابنا على إنستجرام @dafa.eg</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default InstagramSection;
