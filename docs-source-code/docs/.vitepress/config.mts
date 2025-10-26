import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: "/",
  lang: "en-US",
  title: "SaasPilot Docs",
  description:
    "A comprehensive Next.js SaaS starter kit with authentication, payments, AI integration, and modern UI components. Build scalable web applications faster with pre-configured features including Stripe payments, Resend email service, social login, and OpenAI integration.",

  ignoreDeadLinks: true,
  sitemap: { hostname: "https://saaspilot.vercel.app" },
  head: [
    ["link", { rel: "icon", href: "/favicon.ico" }],
    ["link", { rel: "preconnect", href: "https://fonts.googleapis.com" }],
    ["link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" }],
    [
      "link",
      {
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap",
        rel: "stylesheet"
      }
    ],
    ["meta", { name: "author", content: "Nabed Khan" }],
    [
      "meta",
      {
        name: "keywords",
        content:
          "docs, vitepress, nextjs, saas, starter kit, authentication, payments, ai integration, modern ui components, stripe, resend, openai, google oauth, social login, database, storage, emails, saas starter kit, saas template, saas boilerplate, tailwind template, nextjs template, nextjs starter kit, nextjs boilerplate, nextjs saas, nextjs saas template, nextjs saas boilerplate, nextjs saas starter kit, nextjs saas template, nextjs saas boilerplate, nextjs saas starter kit"
      }
    ]
  ],

  appearance: "dark",

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: "/logo.png",
    search: { provider: "local" },
    nav: [
      {
        text: "Live Demo",
        rel: "no-refferal",
        target: "blank",
        link: "https://saaspilot.vercel.app"
      },
      {
        text: "Get SaasPilot",
        rel: "no-refferal",
        target: "blank",
        link: "https://saaspilot.vercel.app"
      }
    ],
    sidebar: [
      {
        text: "Introduction",
        collapsed: false,
        items: [
          { text: "Get Started", link: "/" },
          { text: "Project Structure", link: "/structure" }
        ]
      },
      {
        text: "Core Features",
        collapsed: false,
        items: [
          {
            text: "Authentication",
            collapsed: true,
            items: [
              { text: "Credential-based", link: "/auth/email" },
              { text: "Google OAuth", link: "/auth/google" }
            ]
          },
          { text: "Database", link: "/database" },
          { text: "Payment", link: "/payment" },
          { text: "Emails", link: "/emails" },
          { text: "Storage", link: "/storage" }
        ]
      },
      {
        text: "Deployment",
        collapsed: false,
        items: [{ text: "Vercel", link: "/deploy/vercel" }]
      },
      {
        text: "Resources",
        collapsed: false,
        items: [{ text: "References", link: "/references" }]
      }
    ],
    footer: {
      message: "Built with SaasPilot",
      copyright: `© ${new Date().getFullYear()} SaasPilot`
    }
  }
});
