import { Work } from "@/components/sections/work";
import { humanBehaviorGallery } from "@/config/galleries";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Human Behavior",
  description: humanBehaviorGallery.description,
};

export default function HumanBehaviorWorkPage() {
  return (
    <Work title={humanBehaviorGallery.title} data={humanBehaviorGallery.items} />
  );
}
