import React from "react";
import { SingleBoxPage } from "@/modules/SingleBox/SingleBoxPage";
import { ALL_BOXES } from "@/shared/lib/consts/boxesData";
import type { Metadata } from "next";

export function generateStaticParams() {
  return Object.keys(ALL_BOXES).map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const box = ALL_BOXES[id] || ALL_BOXES["essential-box"];
  return {
    title: `${box.title} | دفا DAFA`,
    description: box.subtitle,
  };
}

export default async function BoxDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <SingleBoxPage boxId={id} />;
}
