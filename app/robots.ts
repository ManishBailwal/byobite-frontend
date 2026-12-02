
import type { MetadataRoute } from "next";

const BASE_URL = "https://bringyourownbite.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/login",
        "/signup",
        "/profile/",
        "/userDashboard/",
        "/adminDashboard/",
        "/forgot-password",
        "/verify-otp",
        "/reset-password",
      ],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
