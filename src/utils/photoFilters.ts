import { PhotoFilter } from "@/pages/Index";

export const getFilterClass = (filter: PhotoFilter): string => {
  switch (filter) {
    case "vintage":
      return "sepia-[0.3] contrast-[1.1] brightness-[1.05]";
    case "bw":
      return "grayscale";
    case "warm":
      return "saturate-[1.2] contrast-[1.05] brightness-[1.05] hue-rotate-[-5deg]";
    case "cool":
      return "saturate-[0.9] contrast-[1.1] brightness-[0.95] hue-rotate-[10deg]";
    case "vibrant":
      return "saturate-[1.5] contrast-[1.2] brightness-[1.1]";
    case "none":
    default:
      return "";
  }
};
