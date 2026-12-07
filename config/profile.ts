/**
 * Who you are. Every other config file reads identity from here, so a name,
 * email or handle only ever needs to change in this one place.
 */
export const profile = {
  name: "Lokendra Kushwah",
  email: "lokendrakushwah8051@gmail.com",
  /** Handles only, no URLs or "@". */
  github: "lokendrakushwah12",
  twitter: "lokendratwt",
  linkedin: "lokendrakushwah",
} as const;

export const profileLinks = {
  github: `https://github.com/${profile.github}`,
  twitter: `https://x.com/${profile.twitter}`,
  linkedin: `https://www.linkedin.com/in/${profile.linkedin}`,
} as const;
