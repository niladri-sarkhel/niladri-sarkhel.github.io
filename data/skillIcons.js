const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const SIMPLE_ICON = "https://cdn.simpleicons.org";

const devicon = (path, opts = {}) => ({
  src: `${DEVICON}/${path}.svg`,
  ...opts,
});

const simpleIcon = (slug, hex, opts = {}) => ({
  src: `${SIMPLE_ICON}/${slug}/${hex}`,
  ...opts,
});

/**
 * Hashtable mapping skill names (from data/portfolioData.js) to their icon configs.
 *
 * Adding a new skill icon:
 *   "Go": devicon("go/go-original"),
 *   "Next.js": devicon("nextjs/nextjs-original", { invert: true }),
 *   "GraphQL": simpleIcon("graphql", "e10098"),
 *   "System Design": { fallback: "architecture", color: "#cba6f7" },
 *
 * Supported fallback icon keys (rendered if no `src` is provided or offline):
 *   database | api | key | verified | hub | shield | tree | http |
 *   science | integration | check | bug | sync | book | cloud | code | terminal
 */
export const SKILL_ICON_MAP = {
  // Languages
  "JavaScript (ES6+)": devicon("javascript/javascript-original", { fallback: "code", color: "#f7df1e" }),
  TypeScript: devicon("typescript/typescript-original", { fallback: "code", color: "#3178c6" }),
  SQL: { fallback: "database", color: "#74c7ec" },
  "C++": devicon("cplusplus/cplusplus-original", { fallback: "code", color: "#00599c" }),
  C: devicon("c/c-original", { fallback: "code", color: "#659ad2" }),
  Python: devicon("python/python-original", { fallback: "code", color: "#3776ab" }),
  Lua: devicon("lua/lua-original", { fallback: "code", color: "#74c7ec" }),

  // Backend & APIs
  "Node.js": devicon("nodejs/nodejs-original", { fallback: "code", color: "#5fa04e" }),
  "Express.js": devicon("express/express-original", { invert: true, fallback: "api", color: "#cdd6f4" }),
  "REST APIs": { fallback: "api", color: "#74c7ec" },
  JWT: simpleIcon("jsonwebtokens", "f5c2e7", { fallback: "key", color: "#f5c2e7" }),
  OAuth: { fallback: "verified", color: "#fab387" },
  "API Design": { fallback: "hub", color: "#cba6f7" },
  "Auth & Authz": { fallback: "shield", color: "#a6e3a1" },

  // Databases & Caching
  PostgreSQL: devicon("postgresql/postgresql-original", { fallback: "database", color: "#336791" }),
  MongoDB: devicon("mongodb/mongodb-original", { fallback: "database", color: "#47a248" }),
  Mongoose: devicon("mongoose/mongoose-original", { fallback: "database", color: "#f38ba8" }),
  Redis: devicon("redis/redis-original", { fallback: "database", color: "#dc382d" }),
  "Data Modeling": { fallback: "tree", color: "#94e2d5" },

  // Frontend
  "React.js": devicon("react/react-original", { fallback: "code", color: "#61dafb" }),
  HTML5: devicon("html5/html5-original", { fallback: "code", color: "#e34f26" }),
  CSS3: devicon("css3/css3-original", { fallback: "code", color: "#1572b6" }),
  Vite: devicon("vitejs/vitejs-original", { fallback: "code", color: "#bd34fe" }),
  "Tailwind CSS": devicon("tailwindcss/tailwindcss-original", { fallback: "code", color: "#38bdf8" }),
  "Material UI": devicon("materialui/materialui-original", { fallback: "code", color: "#007fff" }),

  // Testing & Debugging
  Jest: devicon("jest/jest-plain", { fallback: "science", color: "#c21325" }),
  Supertest: { fallback: "http", color: "#89dceb" },
  "Unit Testing": { fallback: "science", color: "#a6e3a1" },
  "Integration Testing": { fallback: "integration", color: "#cba6f7" },
  "E2E Testing": { fallback: "check", color: "#f9e2af" },
  Debugging: { fallback: "bug", color: "#f38ba8" },

  // DevOps & Deployment
  Git: devicon("git/git-original", { fallback: "code", color: "#f05032" }),
  GitHub: devicon("github/github-original", { invert: true, fallback: "code", color: "#cdd6f4" }),
  Docker: devicon("docker/docker-original", { fallback: "cloud", color: "#2496ed" }),
  "GitHub Actions": devicon("githubactions/githubactions-original", { fallback: "sync", color: "#2088ff" }),
  "CI/CD": { fallback: "sync", color: "#94e2d5" },
  Linux: devicon("linux/linux-original", { fallback: "terminal", color: "#f9e2af" }),
  Bash: devicon("bash/bash-original", { fallback: "terminal", color: "#a6e3a1" }),
  Render: simpleIcon("render", "cdd6f4", { fallback: "cloud", color: "#cdd6f4" }),
  Vercel: devicon("vercel/vercel-original", { invert: true, fallback: "cloud", color: "#cdd6f4" }),

  // Documentation & Tools
  "Technical Documentation": { fallback: "book", color: "#f9e2af" },
  Postman: devicon("postman/postman-original", { fallback: "api", color: "#ff6c37" }),
  Bruno: simpleIcon("bruno", "f4aa41", { fallback: "api", color: "#f4aa41" }),
  Neovim: devicon("neovim/neovim-original", { fallback: "terminal", color: "#57a143" }),
  VSCode: devicon("vscode/vscode-original", { fallback: "code", color: "#007acc" }),
};

// Precomputed lowercase lookup table for resilient matching
const NORMALIZED_ICON_MAP = Object.fromEntries(
  Object.entries(SKILL_ICON_MAP).map(([key, value]) => [key.toLowerCase(), value])
);

export const getSkillIconConfig = (skillName) => {
  if (!skillName) return null;
  return SKILL_ICON_MAP[skillName] ?? NORMALIZED_ICON_MAP[skillName.toLowerCase()] ?? null;
};
