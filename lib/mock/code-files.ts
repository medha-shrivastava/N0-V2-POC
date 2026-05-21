export type CodeFileLanguage = "typescript" | "css" | "json" | "html";

export interface CodeFile {
  path: string;
  name: string;
  language: CodeFileLanguage;
  content: string;
  original?: string;
}

export interface CodeFolder {
  type: "folder";
  name: string;
  path: string;
  children: CodeTreeNode[];
  defaultOpen?: boolean;
}

export interface CodeTreeFile {
  type: "file";
  path: string;
}

export type CodeTreeNode = CodeFolder | CodeTreeFile;

export const CODE_FILES: CodeFile[] = [
  {
    path: "src/components/Header.tsx",
    name: "Header.tsx",
    language: "typescript",
    content: `import React from "react";

type HeaderProps = {
  brand?: string;
};

export function Header({ brand = "my-app" }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__inner">
        <a href="/" className="header__brand">
          {brand}
        </a>
        <nav aria-label="Main navigation">
          <ul className="header__nav">
            <li><a href="#features">Features</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#about">About</a></li>
          </ul>
        </nav>
        <button className="header__cta" type="button">
          Get Started
        </button>
      </div>
    </header>
  );
}
`,
    original: `import React from "react";

export function Header() {
  return (
    <header className="topbar">
      <div className="container">
        <a href="/" className="brand">
          starter-app
        </a>
        <nav>
          <ul className="nav-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#about">About</a></li>
          </ul>
        </nav>
        <button className="primary-btn" type="button">
          Start
        </button>
      </div>
    </header>
  );
}
`,
  },
  {
    path: "src/components/Hero.tsx",
    name: "Hero.tsx",
    language: "typescript",
    content: `import React from "react";

export function Hero() {
  return (
    <section className="hero" id="features">
      <p className="hero__eyebrow">React + TypeScript</p>
      <h1 className="hero__title">Build polished interfaces faster.</h1>
      <p className="hero__subtitle">
        Ship product-ready pages with reusable components, clear architecture,
        and a workflow your team can maintain.
      </p>
      <div className="hero__actions">
        <button type="button" className="button button--primary">
          Launch Demo
        </button>
        <button type="button" className="button button--ghost">
          View Docs
        </button>
      </div>
      <ul className="hero__stats">
        <li><strong>120+</strong> production components</li>
        <li><strong>99.9%</strong> uptime on preview builds</li>
        <li><strong>4.8/5</strong> developer satisfaction</li>
      </ul>
    </section>
  );
}
`,
  },
  {
    path: "src/components/Footer.tsx",
    name: "Footer.tsx",
    language: "typescript",
    content: `import React from "react";

export function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer__inner">
        <p>© {new Date().getFullYear()} my-app. All rights reserved.</p>
        <ul className="footer__links">
          <li><a href="/privacy">Privacy</a></li>
          <li><a href="/terms">Terms</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </div>
    </footer>
  );
}
`,
  },
  {
    path: "src/App.tsx",
    name: "App.tsx",
    language: "typescript",
    content: `import React from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Footer } from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app-shell">
      <Header brand="my-app" />
      <main>
        <Hero />
      </main>
      <Footer />
    </div>
  );
}

export default App;
`,
    original: `import React from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <section className="hero">
          <h1>Starter template</h1>
          <p>Build quickly with reusable components.</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
`,
  },
  {
    path: "src/App.css",
    name: "App.css",
    language: "css",
    content: `.app-shell {
  min-height: 100vh;
  background: linear-gradient(180deg, #0f172a 0%, #111827 100%);
  color: #e5e7eb;
}

.header,
.footer {
  border-bottom: 1px solid rgba(148, 163, 184, 0.2);
}

.header__inner,
.footer__inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem 1.25rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.hero {
  max-width: 760px;
  margin: 4rem auto;
  padding: 0 1.25rem;
}

.hero__title {
  font-size: 2.5rem;
  line-height: 1.1;
  margin-bottom: 0.75rem;
}
`,
  },
  {
    path: "src/index.tsx",
    name: "index.tsx",
    language: "typescript",
    content: `import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
`,
  },
  {
    path: "src/index.css",
    name: "index.css",
    language: "css",
    content: `*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body,
#root {
  margin: 0;
  min-height: 100%;
}

body {
  font-family: "Inter", sans-serif;
  background: #0b1020;
}
`,
  },
  {
    path: "package.json",
    name: "package.json",
    language: "json",
    content: `{
  "name": "my-app",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-scripts": "5.0.1",
    "typescript": "^5.6.2"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test"
  }
}
`,
  },
  {
    path: "tsconfig.json",
    name: "tsconfig.json",
    language: "json",
    content: `{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"]
}
`,
  },
  {
    path: "public/index.html",
    name: "index.html",
    language: "html",
    content: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#111827" />
    <meta name="description" content="React app bootstrapped for playground demo" />
    <title>my-app</title>
  </head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
  </body>
</html>
`,
  },
];

export const CODE_TREE: CodeTreeNode[] = [
  {
    type: "folder",
    name: "my-app",
    path: "my-app",
    defaultOpen: true,
    children: [
      {
        type: "folder",
        name: "public",
        path: "public",
        defaultOpen: true,
        children: [{ type: "file", path: "public/index.html" }],
      },
      {
        type: "folder",
        name: "src",
        path: "src",
        defaultOpen: true,
        children: [
          {
            type: "folder",
            name: "components",
            path: "src/components",
            defaultOpen: true,
            children: [
              { type: "file", path: "src/components/Header.tsx" },
              { type: "file", path: "src/components/Hero.tsx" },
              { type: "file", path: "src/components/Footer.tsx" },
            ],
          },
          { type: "file", path: "src/App.tsx" },
          { type: "file", path: "src/App.css" },
          { type: "file", path: "src/index.tsx" },
          { type: "file", path: "src/index.css" },
        ],
      },
      { type: "file", path: "package.json" },
      { type: "file", path: "tsconfig.json" },
    ],
  },
];

export const DEFAULT_ACTIVE_FILE_PATH = "src/components/Header.tsx";

export function getCodeFile(path: string) {
  return CODE_FILES.find((file) => file.path === path);
}
