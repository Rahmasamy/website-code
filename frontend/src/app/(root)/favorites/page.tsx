import React from "react";
import type { Metadata } from "next";
import { FavoritesPage } from "@/modules/Favorites/FavoritesPage";

export const metadata: Metadata = {
  title: "قائمة المفضلة | دفا DAFA",
  description: "استعرضي بوكسات دفا التي قمتِ بحفظها في قائمة المفضلة.",
};

export default function FavoritesRoute() {
  return <FavoritesPage />;
}
