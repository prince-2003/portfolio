import { Work } from "@/components/sections/work";
import { designGallery } from "@/config/galleries";
import type { Metadata } from "next";

const { title, description, ogImage, items } = designGallery;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    images: ogImage ? [{ url: ogImage }] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ogImage ? [ogImage] : undefined,
  },
};

export default function DesignPage() {
  return <Work title={title} data={items} />;
}
