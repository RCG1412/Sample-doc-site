// @ts-check
// Change these two values to match your GitHub account and repository.
const GITHUB_USER = "RCG1412";
const REPO_NAME = "Sample-doc-site";
const SITE_URL = `https://${GITHUB_USER}.github.io`;
const REPO_URL = `https://github.com/${GITHUB_USER}/${REPO_NAME}`;

const config = {
  title: "xyz Pay documentation",
  tagline: "User guide and API guide for xyz Pay",
  favicon: "img/favicon.ico",
  url: SITE_URL,
  baseUrl: `/${REPO_NAME}/`,
  organizationName: GITHUB_USER,
  projectName: REPO_NAME,
  trailingSlash: false,
  markdown: { format: "detect" },
  onBrokenLinks: "throw",
  titleDelimiter: "|",
  i18n: { defaultLocale: "en", locales: ["en"] },

  headTags: [
    {
      tagName: "script",
      attributes: { type: "application/ld+json" },
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "xyz Pay documentation",
        url: `${SITE_URL}/${REPO_NAME}/`,
      }),
    },
  ],

  plugins: [
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "api-guide",
        path: "docs/api-guide",
        routeBasePath: "api-guide",
        sidebarPath: "./sidebars-api.js",
        editUrl: `${REPO_URL}/edit/main/`,
      },
    ],
  ],

  presets: [
    [
      "classic",
      {
        docs: {
          path: "docs/user-guide",
          routeBasePath: "user-guide",
          sidebarPath: "./sidebars.js",
          editUrl: `${REPO_URL}/edit/main/`,
        },
        blog: false,
        theme: { customCss: "./src/css/custom.css" },
        sitemap: { changefreq: "weekly", priority: 0.5, filename: "sitemap.xml" },
      },
    ],
  ],

  themeConfig: {
    navbar: {
      title: "xyz Pay",
      logo: {
        alt: "xyz Pay logo",
        src: "img/logo.svg",
      },
      items: [
        { type: "docSidebar", sidebarId: "userGuideSidebar", position: "left", label: "User guide" },
        { type: "docSidebar", sidebarId: "apiGuideSidebar", docsPluginId: "api-guide", position: "left", label: "API guide" },
      ],
    },
    footer: { style: "dark", copyright: "xyz Pay is a fictional product. Sample documentation." },
  },
};

module.exports = config;
