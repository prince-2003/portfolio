/**
 * Who you are. Every other config file reads identity from here, so a name,
 * email or handle only ever needs to change in this one place.
 */
export const profile = {
  name: "Prince",
  /** Public username, shown beside your name in the top bar. Empty hides it. */
  handle: "headhunter",
  email: "prince.work.1721@gmail.com",
  /** Handles only, no URLs or "@". Leave a handle empty to hide that link. */
  github: "prince-2003",
  twitter: "",
  linkedin: "prince-709a62258",
} as const;

const handleUrl = (base: string, handle: string) =>
  handle ? `${base}${handle}` : undefined;

export const profileLinks = {
  github: `https://github.com/${profile.github}`,
  twitter: handleUrl("https://x.com/", profile.twitter),
  linkedin: handleUrl("https://www.linkedin.com/in/", profile.linkedin),
} as const;
