import pkg from "../../package.json";

export const VERSION = pkg.version;
export const REPO = pkg.homepage.replace(/#.*$/, "");
export const NPM = `https://www.npmjs.com/package/${pkg.name}`;
export const INSTALL = `npm install ${pkg.name} framer-motion lucide-react`;
