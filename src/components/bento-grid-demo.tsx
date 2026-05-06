import { cn } from "@/lib/utils";
import React from "react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { Lens } from "@/components/ui/lens";
import {
  IconArrowWaveRightUp,
  IconBoxAlignRightFilled,
  IconBoxAlignTopLeft,
  IconClipboardCopy,
  IconFileBroken,
  IconSignature,
  IconTableColumn,
} from "@tabler/icons-react";

export default function BentoGridDemo() {
  return (
    <BentoGrid className="w-full max-w-[85rem] mx-auto px-2 md:px-6 lg:px-8">
      {items.map((item, i) => (
        <BentoGridItem
          key={i}
          title={item.title}
          description={item.description}
          header={item.header}
          icon={item.icon}
          className={i === 3 || i === 6 ? "md:col-span-2" : ""}
        />
      ))}
    </BentoGrid>
  );
}
const ImageHeader = ({ src }: { src: string }) => (
  <Lens zoomFactor={2} lensSize={150}>
    <img src={src} alt="grid-image" className="flex flex-1 w-full h-full min-h-[18rem] rounded-xl object-cover object-center" />
  </Lens>
);

const items = [
  {
    title: "Tiered Subscription Plans",
    description: "Choose Academic, Research, or Industrial safety tiers.",
    header: <ImageHeader src="/g1.jpg" />,
    icon: <IconClipboardCopy className="h-8 w-8 text-neutral-500" />,
  },
  {
    title: "Exclusive Golden Codes",
    description: "Unlock premium features with unique activation codes.",
    header: <ImageHeader src="/g2.jpg" />,
    icon: <IconFileBroken className="h-8 w-8 text-neutral-500" />,
  },
  {
    title: "Interactive Safety Dashboard",
    description: "Monitor lab traffic with modern visual analytics.",
    header: <ImageHeader src="/g3.jpg" />,
    icon: <IconSignature className="h-8 w-8 text-neutral-500" />,
  },
  {
    title: "AI Vision Detection",
    description: "Real-time computer vision for PPE compliance.",
    header: <ImageHeader src="/g4.jpg" />,
    icon: <IconTableColumn className="h-8 w-8 text-neutral-500" />,
  },
  {
    title: "Automated System Logs",
    description: "Record entries and timestamps automatically in dashboard.",
    header: <ImageHeader src="/g5.jpg" />,
    icon: <IconArrowWaveRightUp className="h-8 w-8 text-neutral-500" />,
  },
  {
    title: "Seamless Modern Authentication",
    description: "Secure access using Google and modern providers.",
    header: <ImageHeader src="/g6.jpg" />,
    icon: <IconBoxAlignTopLeft className="h-8 w-8 text-neutral-500" />,
  },
  {
    title: "Custom Enterprise Solutions",
    description: "Request personalized features for large industrial needs.",
    header: <ImageHeader src="/g7.jpg" />,
    icon: <IconBoxAlignRightFilled className="h-8 w-8 text-neutral-500" />,
  },
];
