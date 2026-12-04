import React from "react";
import type { Metadata } from "next";
import { ProfileLayout } from "@/layout/profile/ProfileLayout";

export const metadata: Metadata = {
  title: "حسابي الشخصي | دفا DAFA",
  description: "إدارة بياناتك الشخصية، متابعة طلباتك السابقة، وعناوين التوصيل في دفا.",
};

export default function ProfilePage() {
  return <ProfileLayout />;
}
