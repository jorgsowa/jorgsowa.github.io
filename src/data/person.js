export const personDescription =
  "Software engineer in Zürich. Backend and platform systems, developer tooling and application security, in Go, Rust, C and PHP.";

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jorg Sowa",
  url: "https://jorgsowa.me",
  email: "jorg.sowa@gmail.com",
  sameAs: [
    "https://github.com/jorgsowa",
    "https://stackoverflow.com/users/7082164/jsowa",
  ],
  jobTitle: "Software Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Zürich", addressCountry: "CH" },
  knowsAbout: [
    "Software engineering",
    "Backend development",
    "Platform engineering",
    "Application security",
    "Go",
    "Rust",
    "C",
    "PHP",
    "Static analysis",
    "Compilers",
  ],
  description: personDescription,
};
