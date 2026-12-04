export const SITE = {
  name: "NextWave Global",
  academyUrl:
    process.env.NEXT_PUBLIC_ACADEMY_URL ??
    "https://nextwaveglobalacademy.vercel.app/",
  email: "nextwaveglobalinfo@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/company/nextwave-g/",
    telegram: "https://t.me/+NdjMKKMF6rNjNjBk",
    instagram: "https://www.instagram.com/next_waveglobal/",
  },
} as const;
