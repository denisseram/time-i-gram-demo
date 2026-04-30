// Ambient module declaration for the CDN-loaded time-i-gram bundle
// This file tells TypeScript to accept imports from URLs that include
// the package name (wildcard). The runtime module is loaded from unpkg.
declare module '*time-i-gram*' {
  // The library exposes an `embed` function; other exports exist but
  // we type them as any to keep things simple for this demo site.
  export function embed(container: any, spec: any): Promise<any>;
  const _default: any;
  export default _default;
}

declare module 'https://unpkg.com/@vanessa_stoiber1999/time-i-gram@0.0.1/dist/index.js' {
  export function embed(container: any, spec: any): Promise<any>;
  const _default: any;
  export default _default;
}
