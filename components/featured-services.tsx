import { getService } from "@/lib/services";
import { ServiceCarousel } from "./service-carousel";

const featured = [
  {
    slug: "social-media-marketing",
    visualAlt: "A smartphone showing a social feed beside a short-video preview",
    theme: "orange",
    dashboard: {
      title: "Social performance",
      metrics: [
        { label: "Reach", value: "48.2K" },
        { label: "Engagement rate", value: "5.8%" },
        { label: "Link clicks", value: "1,240" },
      ],
      trend: { label: "Reach trend", values: [1800, 2500, 2100, 3100, 2900, 4200, 3900, 5100, 4700, 5900, 5400, 6600] },
      bars: { label: "Link clicks", values: [180, 245, 340, 475] },
    },
  },
  {
    slug: "web-development",
    visualAlt: "A laptop and phone showing the desktop and mobile versions of a website",
    theme: "blue",
    dashboard: {
      title: "Website performance",
      metrics: [
        { label: "Sessions", value: "12.6K" },
        { label: "Avg. load", value: "1.4s" },
        { label: "Enquiries", value: "184" },
      ],
      trend: { label: "Traffic trend", values: [550, 680, 630, 850, 900, 820, 1110, 1210, 1020, 1510, 1430, 1890] },
      bars: { label: "Enquiries", values: [31, 42, 48, 63] },
    },
  },
  {
    slug: "shopify",
    visualAlt: "A laptop showing a product storefront beside a green shopping bag",
    theme: "green",
    dashboard: {
      title: "Store performance",
      metrics: [
        { label: "Sales", value: "$24.6K" },
        { label: "Orders", value: "386" },
        { label: "Conversion rate", value: "3.2%" },
      ],
      trend: { label: "Sales trend", values: [750, 1100, 1450, 1350, 1850, 1600, 2200, 2550, 2400, 3150, 2900, 3300] },
      bars: { label: "Orders", values: [71, 84, 103, 128] },
    },
  },
  {
    slug: "video-editing",
    visualAlt: "A monitor showing a video preview and multitrack editing timeline",
    theme: "purple",
    dashboard: {
      title: "Video performance",
      metrics: [
        { label: "Video views", value: "32.8K" },
        { label: "Avg. watch", value: "24s" },
        { label: "Completions", value: "42%" },
      ],
      trend: { label: "Views trend", values: [1000, 1350, 2050, 1750, 2100, 2750, 2550, 3150, 2950, 4050, 3750, 5350] },
      bars: { label: "Watch hours", values: [32, 42, 60, 85] },
    },
  },
  {
    slug: "custom-software",
    visualAlt: "A tablet displaying a business operations dashboard",
    theme: "orange",
    dashboard: {
      title: "Workflow performance",
      metrics: [
        { label: "Tasks completed", value: "1,280" },
        { label: "Automation rate", value: "62%" },
        { label: "Avg. turnaround", value: "18m" },
      ],
      trend: { label: "Tasks completed", values: [250, 300, 340, 390] },
      bars: { label: "Automated tasks", values: [134, 172, 224, 264] },
    },
  },
  {
    slug: "artificial-intelligence",
    visualAlt: "A laptop showing an AI assistant workspace beside a processor",
    theme: "purple",
    dashboard: {
      title: "AI workflow performance",
      metrics: [
        { label: "Requests", value: "8,400" },
        { label: "Passed review", value: "94%" },
        { label: "Avg. response", value: "2.1s" },
      ],
      trend: { label: "Requests", values: [1620, 1860, 2260, 2660] },
      bars: { label: "Reviews completed", values: [220, 265, 320, 395] },
    },
  },
  {
    slug: "mobile-app-development",
    visualAlt: "Two smartphones showing different screens from the same travel app",
    theme: "blue",
    dashboard: {
      title: "App performance",
      metrics: [
        { label: "Installs", value: "6,400" },
        { label: "New accounts", value: "2,184" },
        { label: "Crash-free users", value: "99.4%" },
      ],
      trend: { label: "Installs", values: [1150, 1400, 1750, 2100] },
      bars: { label: "New accounts", values: [340, 466, 615, 763] },
    },
  },
  {
    slug: "cloud-services",
    visualAlt: "A server rack beside a rack-mounted server module",
    theme: "green",
    dashboard: {
      title: "Cloud operations",
      metrics: [
        { label: "Uptime", value: "99.95%" },
        { label: "Avg. latency", value: "142ms" },
        { label: "Deployments", value: "24" },
      ],
      trend: { label: "Latency (ms)", values: [165, 145, 138, 120] },
      bars: { label: "Deployments", values: [4, 5, 8, 7] },
    },
  },
  {
    slug: "engineering-outsourcing",
    visualAlt: "A laptop showing a code review and a remote engineering team",
    theme: "orange",
    dashboard: {
      title: "Engineering delivery",
      metrics: [
        { label: "Work items done", value: "48" },
        { label: "Reviews", value: "32" },
        { label: "Avg. lead time", value: "3.2d" },
      ],
      trend: { label: "Work items done", values: [9, 11, 13, 15] },
      bars: { label: "Code reviews", values: [6, 7, 9, 10] },
    },
  },
  {
    slug: "wordpress",
    visualAlt: "A laptop showing a block editor and a blog article preview",
    theme: "blue",
    dashboard: {
      title: "WordPress activity",
      metrics: [
        { label: "Sessions", value: "9.2K" },
        { label: "Form submissions", value: "116" },
        { label: "Avg. load", value: "1.6s" },
      ],
      trend: { label: "Sessions", values: [1700, 2060, 2490, 2950] },
      bars: { label: "Form submissions", values: [18, 24, 33, 41] },
    },
  },
  {
    slug: "amazon",
    visualAlt: "Inventory boxes and a handheld barcode scanner",
    theme: "orange",
    dashboard: {
      title: "Amazon seller activity",
      metrics: [
        { label: "Product sales", value: "$18.4K" },
        { label: "Units sold", value: "460" },
        { label: "Active listings", value: "36" },
      ],
      trend: { label: "Product sales", values: [3600, 4160, 4920, 5720] },
      bars: { label: "Units sold", values: [90, 104, 123, 143] },
    },
  },
  {
    slug: "ebay",
    visualAlt: "A vintage camera next to its online resale listing",
    theme: "green",
    dashboard: {
      title: "eBay listing activity",
      metrics: [
        { label: "Listing views", value: "7.4K" },
        { label: "Orders", value: "156" },
        { label: "Active listings", value: "84" },
      ],
      trend: { label: "Listing views", values: [1360, 1640, 1980, 2420] },
      bars: { label: "Orders", values: [27, 34, 41, 54] },
    },
  },
  {
    slug: "etsy",
    visualAlt: "Handmade ceramics beside a parcel wrapped with twine",
    theme: "purple",
    dashboard: {
      title: "Etsy shop activity",
      metrics: [
        { label: "Shop visits", value: "4.8K" },
        { label: "Orders", value: "124" },
        { label: "Favourites", value: "310" },
      ],
      trend: { label: "Shop visits", values: [920, 1070, 1290, 1520] },
      bars: { label: "Orders", values: [19, 28, 34, 43] },
    },
  },
  {
    slug: "dropshipping",
    visualAlt: "Shipping parcels beside a label printer",
    theme: "blue",
    dashboard: {
      title: "Order operations",
      metrics: [
        { label: "Orders", value: "284" },
        { label: "Orders routed", value: "270" },
        { label: "Routing rate", value: "95%" },
      ],
      trend: { label: "Orders", values: [49, 62, 76, 97] },
      bars: { label: "Orders routed", values: [46, 58, 73, 93] },
    },
  },
  {
    slug: "graphic-design",
    visualAlt: "A fan of color swatches on printed brand proofs",
    theme: "green",
    dashboard: {
      title: "Creative production",
      metrics: [
        { label: "Assets delivered", value: "36" },
        { label: "First-pass approvals", value: "83%" },
        { label: "Formats", value: "5" },
      ],
      trend: { label: "Assets delivered", values: [6, 8, 10, 12] },
      bars: { label: "First-pass approvals", values: [5, 6, 9, 10] },
    },
  },
] as const;

export function FeaturedServices() {
  const slides = featured.map(({ slug, theme, dashboard, visualAlt }) => {
    const service = getService(slug);

    if (!service) {
      throw new Error("Missing featured service: " + slug);
    }

    return {
      slug,
      theme,
      dashboard,
      visualAlt,
      title: service.title,
      description: service.description,
      icon: service.icon,
      offerings: service.offerings.slice(0, 3).map(({ title }) => title),
    };
  });

  return <ServiceCarousel slides={slides} />;
}
