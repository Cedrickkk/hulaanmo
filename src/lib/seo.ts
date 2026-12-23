export const siteConfig = {
  name: "John Cedric Panti",
  shortName: "Cedrickkk",
  title: "John Cedric Panti | Software Developer",
  description:
    "Full-stack developer specializing in Java, JavaScript, and PHP. Building web applications with Spring Boot, React, and Laravel. Currently deepening expertise in backend development with Spring Data, Spring Security, and REST APIs.",
  url: "https://cedrickkk.vercel.app",
  ogImage: "/og.png?v=2",
  ogImageAlt: "John Cedric Panti, Junior Software Developer, with the joined CP mark",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  locale: "en_US",
  twitterHandle: "",
  keywords: [
    "John Cedric Panti",
    "Cedrickkk",
    "Java Developer",
    "Spring Boot Developer",
    "Full-stack Developer",
    "React Developer",
    "Laravel Developer",
    "Backend Developer Philippines",
    "Software Developer Portfolio",
  ],
};

type PageSeo = {
  title?: string;
  description?: string;
};

export function resolveSeo({ title, description }: PageSeo = {}) {
  return {
    title: title ? `${title} - ${siteConfig.name}` : siteConfig.title,
    description: description ?? siteConfig.description,
  };
}
