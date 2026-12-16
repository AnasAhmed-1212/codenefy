import type { StaticImageData } from "next/image";
import webDevelopment from "@/assets/banner-posts/web-development.png";
import customSoftware from "@/assets/banner-posts/custom-software.png";
import artificialIntelligence from "@/assets/banner-posts/artificial-intelligence.png";
import mobileAppDevelopment from "@/assets/banner-posts/mobile-app-development.png";
import cloudServices from "@/assets/banner-posts/cloud-services.png";
import engineeringOutsourcing from "@/assets/banner-posts/engineering-outsourcing.png";
import shopify from "@/assets/banner-posts/shopify.png";
import wordpress from "@/assets/banner-posts/wordpress.png";
import amazon from "@/assets/banner-posts/amazon.png";
import ebay from "@/assets/banner-posts/ebay.png";
import etsy from "@/assets/banner-posts/etsy.png";
import dropshipping from "@/assets/banner-posts/dropshipping.png";
import videoEditing from "@/assets/banner-posts/video-editing.png";
import graphicDesign from "@/assets/banner-posts/graphic-design.png";

export const serviceBanners: Readonly<Partial<Record<string, StaticImageData>>> = {
  "web-development": webDevelopment,
  "custom-software": customSoftware,
  "artificial-intelligence": artificialIntelligence,
  "mobile-app-development": mobileAppDevelopment,
  "cloud-services": cloudServices,
  "engineering-outsourcing": engineeringOutsourcing,
  shopify,
  wordpress,
  amazon,
  ebay,
  etsy,
  dropshipping,
  "video-editing": videoEditing,
  "graphic-design": graphicDesign,
  "social-media-marketing": graphicDesign,
};
