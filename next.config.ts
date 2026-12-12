import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "c02.purpledshub.com",
      },
      {
        protocol: "https",
        hostname: "imagedelivery.net",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "media.istockphoto.com",
      },
    ],
  },
  env: {
    DATABASE_URL_NEON: process.env.DATABASE_URL_NEON,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    AUTH_SECRET: process.env.AUTH_SECRET,
    API_URL: process.env.API_URL,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_ID_SECRET: process.env.GOOGLE_CLIENT_ID_SECRET,
    CLOUDFLARE_ACCOUNT_ID: process.env.CLOUDFLARE_ACCOUNT_ID,
    CLOUDFLARE_TOKEN: process.env.CLOUDFLARE_TOKEN,
    NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME:
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    SMTP_SERVER_USERNAME: process.env.SMTP_SERVER_USERNAME,
    SMTP_SERVER_PASSWORD: process.env.SMTP_SERVER_PASSWORD,
    SMTP_SERVER_HOST: process.env.SMTP_SERVER_HOST,
    SITE_MAIL_RECIEVER: process.env.SITE_MAIL_RECIEVER,
    GA_TRACKING_ID: process.env.GA_TRACKING_ID,
    DATA_SETTINGS_ID: process.env.DATA_SETTINGS_ID,
  },
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
