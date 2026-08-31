export const CONTACT = {
  email: "aviralverma571@gmail.com",
  whatsapp: "https://wa.me/9219957315",
  linkedin: "https://www.linkedin.com/in/aviral-verma-062551341",
  github: "https://github.com/aviralverma921",
  instagram: "https://www.instagram.com/__aviral_verma_",
  // Used by the GitHub Activity contribution graph — set this to your real
  // GitHub username to show live data.
  githubUsername: "aviralverma921",
  // Used by the Coding Profiles section — set these to show live LeetCode
  // stats and link out to your HackerRank profile.
  leetcodeUsername: "aviralverma-1",
  hackerrankUsername: "aviralverma571",
  // Drop your PDF resume into /public/resume.pdf and this link will work.
  resumeUrl: "/resume.pdf",
};

export const SOCIAL_LINKS = [
  { id: "email", label: "Email", sub: "Let's talk", href: `mailto:${CONTACT.email}`, external: false },
  { id: "whatsapp", label: "WhatsApp", sub: "Message me", href: CONTACT.whatsapp, external: true },
  { id: "linkedin", label: "LinkedIn", sub: "Connect with me", href: CONTACT.linkedin, external: true },
  { id: "github", label: "GitHub", sub: "Explore my code", href: CONTACT.github, external: true },
  { id: "instagram", label: "Instagram", sub: "Follow me", href: CONTACT.instagram, external: true },
] as const;
