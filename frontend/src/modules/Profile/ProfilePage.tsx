"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Badge } from "@/shared/components/common/Badges/Badge";
import { Button } from "@/shared/components/common/Buttons/Button";
import { Input } from "@/shared/components/common/Input/Input";
import {
  UserIcon,
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  PackageIcon,
  HeartIcon,
  CartIcon,
  ShieldCheckIcon,
  LogOutIcon,
  CheckCircleIcon,
} from "@/shared/components/icons/Icons";
import { useRouter } from "next/navigation";
import { useLogout, useLogoutAll } from "@/modules/auth/hooks/useLogout";
import { AUTH_ROUTES } from "@/modules/auth/config/api.config";
import { getErrorMessage } from "@/shared/lib/utils/Error/get-error-message";

type ProfileTab = "info" | "orders" | "addresses" | "security";

interface OrderRecord {
  id: string;
  date: string;
  status: string;
  statusVariant: "sage" | "rose" | "taupe";
  total: number;
  items: { title: string; qty: number; imageUrl: string }[];
}

interface AddressRecord {
  id: string;
  label: string;
  area: string;
  city: string;
  details: string;
  phone: string;
  isDefault: boolean;
}

const sampleOrders: OrderRecord[] = [
  {
    id: "DAFA-84291",
    date: "20 نوفمبر 2026",
    status: "جاري التجهيز والتغليف",
    statusVariant: "rose",
    total: 899,
    items: [
      {
        title: "إيسنشيال بوكس",
        qty: 1,
        imageUrl: "/images/hero-box.jpg",
      },
    ],
  },
  {
    id: "DAFA-81045",
    date: "04 أكتوبر 2026",
    status: "تم التوصيل ✓",
    statusVariant: "sage",
    total: 1499,
    items: [
      {
        title: "بوكس الأم الجديدة",
        qty: 1,
        imageUrl: "/images/mom-pamper-box.jpg",
      },
    ],
  },
];

const initialAddresses: AddressRecord[] = [
  {
    id: "addr-1",
    label: "المنزل",
    area: "العبور الجديدة",
    city: "القليوبية",
    details: "الحي الثاني، شارع 14، عمارة 8، الدور الثالث",
    phone: "01012345678",
    isDefault: true,
  },
  {
    id: "addr-2",
    label: "منزل العائلة",
    area: "مدينة نصر",
    city: "القاهرة",
    details: "شارع عباس العقاد، عمارة 22، الدور الخامس",
    phone: "01098765432",
    isDefault: false,
  },
];

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("info");
  const router = useRouter();
  const logout = useLogout();
  const logoutAll = useLogoutAll();
  const [logoutError, setLogoutError] = useState<string | null>(null);

  const handleLogout = () => {
    setLogoutError(null);
    // Local session state is cleared even if the request fails (see useLogout).
    logout.mutate(undefined, { onSettled: () => router.replace(AUTH_ROUTES.LOGIN) });
  };

  const handleLogoutAll = () => {
    setLogoutError(null);
    logoutAll.mutate(undefined, {
      onSuccess: () => router.replace(AUTH_ROUTES.LOGIN),
      onError: (error) => setLogoutError(getErrorMessage(error)),
    });
  };
  const [fullName, setFullName] = useState("سارة أحمد");
  const [email, setEmail] = useState("sara@dafa.eg");
  const [phone, setPhone] = useState("01012345678");
  const [babyDate, setBabyDate] = useState("2026-10-01");
  const [savedToast, setSavedToast] = useState(false);

  const [addresses, setAddresses] = useState<AddressRecord[]>(initialAddresses);
  const [addingAddress, setAddingAddress] = useState(false);
  const [newAddressLabel, setNewAddressLabel] = useState("");
  const [newAddressCity, setNewAddressCity] = useState("القاهرة");
  const [newAddressDetails, setNewAddressDetails] = useState("");

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddressLabel.trim() || !newAddressDetails.trim()) return;
    const created: AddressRecord = {
      id: `addr-${Date.now()}`,
      label: newAddressLabel,
      area: newAddressCity,
      city: newAddressCity,
      details: newAddressDetails,
      phone,
      isDefault: false,
    };
    setAddresses((prev) => [...prev, created]);
    setNewAddressLabel("");
    setNewAddressDetails("");
    setAddingAddress(false);
  };

  const navItems: { id: ProfileTab; label: string; icon: React.ReactNode }[] = [
    { id: "info", label: "بياناتي الشخصية", icon: <UserIcon size={18} /> },
    { id: "orders", label: "طلباتي السابقة", icon: <PackageIcon size={18} /> },
    { id: "addresses", label: "عناوين التوصيل", icon: <MapPinIcon size={18} /> },
    { id: "security", label: "الأمان وكلمة المرور", icon: <ShieldCheckIcon size={18} /> },
  ];

  return (
    <div className="py-8 md:py-14 bg-cream/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-20">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-caption text-text-muted mb-6 select-none">
          <Link href="/" className="hover:text-taupe-dark transition-colors">
            الرئيسية
          </Link>
          <span>/</span>
          <span className="font-semibold text-charcoal">حسابي الشخصي</span>
        </nav>

        {/* Profile Overview Hero Banner */}
        <div className="bg-white rounded-3xl border border-border p-6 sm:p-8 shadow-soft mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-5 text-right">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-rose-light border-2 border-rose/40 flex items-center justify-center text-h2 font-extrabold text-taupe-dark flex-shrink-0 shadow-xs">
              {fullName.trim().charAt(0) || "س"}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-h2 sm:text-h1 font-extrabold text-charcoal">
                  أهلاً، {fullName}
                </h1>
                <Badge variant="sage" size="sm">
                  عائلة دفا ✨
                </Badge>
              </div>
              <p dir="ltr" className="text-small text-text-muted text-right">
                {email} • {phone}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <Link href="/favorites" className="flex-1 md:flex-initial">
              <Button
                variant="outline"
                size="sm"
                fullWidth
                icon={<HeartIcon size={16} />}
                iconPosition="right"
              >
                المفضلة (3)
              </Button>
            </Link>
            <Link href="/cart" className="flex-1 md:flex-initial">
              <Button
                variant="primary"
                size="sm"
                fullWidth
                icon={<CartIcon size={16} />}
                iconPosition="right"
              >
                سلة التسوق
              </Button>
            </Link>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Right Sidebar Tabs (RTL first) */}
          <aside className="lg:col-span-4 xl:col-span-3 bg-white rounded-2xl border border-border p-4 shadow-soft space-y-1.5 text-right">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-small font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-taupe-dark text-white shadow-xs"
                      : "text-charcoal hover:bg-cream"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="pt-3 mt-3 border-t border-border">
              <Link
                href="/favorites"
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-small font-semibold text-charcoal hover:bg-cream transition-colors"
              >
                <HeartIcon size={18} />
                <span>قائمة المفضلة</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={logout.isPending || logoutAll.isPending}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-small font-semibold text-error hover:bg-rose-light/40 transition-colors cursor-pointer disabled:opacity-50"
              >
                <LogOutIcon size={18} />
                <span>{logout.isPending ? "جاري تسجيل الخروج..." : "تسجيل الخروج"}</span>
              </button>
              <button
                type="button"
                onClick={handleLogoutAll}
                disabled={logout.isPending || logoutAll.isPending}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-caption font-medium text-text-muted hover:bg-cream transition-colors cursor-pointer disabled:opacity-50"
              >
                <LogOutIcon size={16} />
                <span>{logoutAll.isPending ? "جاري تسجيل الخروج..." : "تسجيل الخروج من كل الأجهزة"}</span>
              </button>
              {logoutError && (
                <p role="alert" className="px-4 pt-2 text-caption text-error">{logoutError}</p>
              )}
            </div>
          </aside>

          {/* Left Tab Content Panel */}
          <div className="lg:col-span-8 xl:col-span-9 text-right">
            {/* TAB 1: Personal Info */}
            {activeTab === "info" && (
              <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-soft">
                <div className="pb-4 border-b border-border/80 mb-6">
                  <h2 className="text-h3 font-bold text-charcoal">
                    بياناتي الشخصية
                  </h2>
                  <p className="text-small text-text-muted mt-1">
                    حدّثي بيانات التواصل الخاصة بكِ لتسهيل تأكيد الطلبات والتوصيل.
                  </p>
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Input
                      label="الاسم بالكامل"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      icon={<UserIcon size={18} />}
                      iconPosition="right"
                    />

                    <Input
                      label="البريد الإلكتروني"
                      type="email"
                      dir="ltr"
                      className="text-right"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      icon={<MailIcon size={18} />}
                      iconPosition="right"
                    />

                    <Input
                      label="رقم الموبايل"
                      type="tel"
                      dir="ltr"
                      className="text-right"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      icon={<PhoneIcon size={18} />}
                      iconPosition="right"
                    />

                    <Input
                      label="تاريخ قدوم البيبي (اختياري)"
                      type="date"
                      value={babyDate}
                      onChange={(e) => setBabyDate(e.target.value)}
                      helperText="نستخدمه لترشيح المقاسات والهدايا المناسبة لعمر طفلك"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Button type="submit" variant="primary" size="md">
                      حفظ التعديلات
                    </Button>
                    {savedToast && (
                      <span className="inline-flex items-center gap-1.5 text-small font-semibold text-sage-dark">
                        <CheckCircleIcon size={18} />
                        تم حفظ بياناتك بنجاح!
                      </span>
                    )}
                  </div>
                </form>
              </div>
            )}

            {/* TAB 2: Orders */}
            {activeTab === "orders" && (
              <div className="space-y-4">
                <div className="bg-white rounded-2xl border border-border p-6 shadow-soft flex items-center justify-between">
                  <div>
                    <h2 className="text-h3 font-bold text-charcoal">
                      طلباتي السابقة ({sampleOrders.length})
                    </h2>
                    <p className="text-small text-text-muted">
                      تابعي تفاصيل وحالة طلباتك من دفا
                    </p>
                  </div>
                  <Link href="/shop">
                    <Button variant="outline" size="sm">
                      تسوق بوكس جديد
                    </Button>
                  </Link>
                </div>

                {sampleOrders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white rounded-2xl border border-border p-6 shadow-soft space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/70">
                      <div>
                        <span className="text-body font-bold text-charcoal block">
                          طلب رقم #{order.id}
                        </span>
                        <span className="text-caption text-text-muted">
                          بتاريخ {order.date}
                        </span>
                      </div>
                      <Badge variant={order.statusVariant} size="md">
                        {order.status}
                      </Badge>
                    </div>

                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-14 h-14 rounded-xl overflow-hidden border border-border flex-shrink-0">
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="text-small font-bold text-charcoal">
                              {item.title}
                            </h4>
                            <span className="text-caption text-text-muted">
                              الكمية: {item.qty}
                            </span>
                          </div>
                        </div>

                        <div className="text-left">
                          <span className="text-body font-extrabold text-charcoal block">
                            {order.total} ج.م
                          </span>
                        </div>
                      </div>
                    ))}

                    <div className="pt-3 border-t border-border/60 flex flex-wrap items-center justify-end gap-3">
                      <Link href="/order-success">
                        <Button variant="outline" size="sm">
                          تفاصيل الطلب
                        </Button>
                      </Link>
                      <Link href="/shop/essential-box">
                        <Button variant="primary" size="sm">
                          إعادة الطلب
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 3: Addresses */}
            {activeTab === "addresses" && (
              <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-soft space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/80">
                  <div>
                    <h2 className="text-h3 font-bold text-charcoal">
                      عناوين التوصيل
                    </h2>
                    <p className="text-small text-text-muted">
                      احفظي عناوينك المفضلة لإتمام الطلب بسرعة
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setAddingAddress(!addingAddress)}
                  >
                    {addingAddress ? "إلغاء" : "+ إضافة عنوان جديد"}
                  </Button>
                </div>

                {addingAddress && (
                  <form
                    onSubmit={handleAddAddress}
                    className="bg-cream/60 border border-border rounded-2xl p-5 space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="تسمية العنوان"
                        placeholder="مثال: المنزل، العمل، بيت ماما"
                        value={newAddressLabel}
                        onChange={(e) => setNewAddressLabel(e.target.value)}
                        required
                      />
                      <Input
                        label="المدينة / المنطقة"
                        placeholder="مثال: القاهرة الجديدة"
                        value={newAddressCity}
                        onChange={(e) => setNewAddressCity(e.target.value)}
                        required
                      />
                    </div>
                    <Input
                      label="العنوان بالتفصيل"
                      placeholder="الشارع، رقم العمارة، الدور"
                      value={newAddressDetails}
                      onChange={(e) => setNewAddressDetails(e.target.value)}
                      required
                    />
                    <Button type="submit" variant="primary" size="sm">
                      حفظ العنوان
                    </Button>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className={`rounded-2xl border p-5 transition-all flex flex-col justify-between gap-4 ${
                        addr.isDefault
                          ? "border-taupe-dark bg-cream/40"
                          : "border-border bg-white"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-body font-bold text-charcoal flex items-center gap-1.5">
                            <MapPinIcon size={16} className="text-taupe-dark" />
                            {addr.label}
                          </span>
                          {addr.isDefault && (
                            <Badge variant="sage" size="sm">
                              الافتراضي
                            </Badge>
                          )}
                        </div>
                        <p className="text-small text-charcoal mb-1">
                          {addr.city} — {addr.area}
                        </p>
                        <p className="text-small text-text-muted leading-relaxed">
                          {addr.details}
                        </p>
                      </div>

                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => setDefaultAddress(addr.id)}
                          className="text-caption font-semibold text-taupe-dark hover:underline text-right cursor-pointer"
                        >
                          تعيين كعنوان افتراضي
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: Security & Password */}
            {activeTab === "security" && (
              <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-soft space-y-6">
                <div className="pb-4 border-b border-border/80">
                  <h2 className="text-h3 font-bold text-charcoal">
                    الأمان وكلمة المرور
                  </h2>
                  <p className="text-small text-text-muted mt-1">
                    إدارة كلمة المرور والتحقق الثنائي عبر البريد الإلكتروني (OTP).
                  </p>
                </div>

                <div className="bg-cream/60 border border-border rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-body font-bold text-charcoal mb-1">
                      تغيير كلمة المرور عبر رمز التحقق (OTP)
                    </h4>
                    <p className="text-small text-text-muted">
                      سنرسل رمز تحقق لبريدك الإلكتروني لتأمين عملية تغيير كلمة المرور.
                    </p>
                  </div>
                  <Link href="/forgot-password">
                    <Button variant="outline" size="md">
                      تغيير كلمة المرور
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
