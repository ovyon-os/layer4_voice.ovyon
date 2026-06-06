module.exports = {
  title: "OVYON OS Voice Portal",
  tagline:
    "All you need to start contributing to voice control for OVYON OS",
  url: "https://voice.ovyon.io",
  baseUrl: "/",
  favicon: "img/favicon.png",
  organizationName: "ovyon", // Usually your GitHub org/user name.
  projectName: "voice.ovyon", // Usually your repo name.
  themeConfig: {
    navbar: {
      title: "Voice Portal",
      logo: {
        alt: "OVYON OS",
        src: "img/logo-pretty.svg",
        srcDark: "img/logo-pretty.svg",
      },
      items: [
        { to: "/docs/overview", label: "Overview", position: "left" },
        { to: "/docs/intents", label: "Intents", position: "left" },
        { to: "/docs/contributing", label: "Contributing", position: "left" },
      ],
    },
    footer: {
      logo: {
        alt: "OVYON OS",
        src: "img/logo-white.svg",
        href: "https://www.ovyon.io",
      },
      style: "dark",
      links: [
        {
          title: "Social",
          items: [
            {
              label: "GitHub",
              href: "https://github.com/ovyon/voice.ovyon",
            },
            {
              label: "Twitter",
              href: "https://twitter.com/hass_devs",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} OVYON OS. Built with Docusaurus.`,
    },
    image: "img/default-social.png",
    mermaid: {
      theme: { light: "neutral", dark: "forest" },
    },
  },
  presets: [
    [
      "@docusaurus/preset-classic",
      {
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
          editUrl:
            "https://github.com/ovyon/voice.ovyon/edit/main/",
        },
        blog: false,
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      },
    ],
  ],
  plugins: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        indexDocs: true,
        indexBlog: true,
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],
  markdown: {
    mermaid: true,
  },
  themes: ["@docusaurus/theme-mermaid"],
};
