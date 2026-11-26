import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

/**
 * The HTML shell of every statically exported page (web only, rendered in Node
 * at export time).
 *
 * `headNodes` and `bodyNodes` are Expo's own tags: the stylesheet, the script
 * bundles, and expo-font's `@font-face` rules and preloads. They must be
 * rendered or the page ships without styles and scripts.
 *
 * Theme colours need nothing here: the stylesheet follows `prefers-color-scheme`
 * on its own. `scripts/postexport-pwa.mjs` adds the manifest, theme-color and
 * touch icon links after the export.
 */

// Production only: the service worker is written by the post-export step.
const registerServiceWorker = `
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js').catch(function () {});
  });
}`;

export default function Root({ children }: PropsWithChildren) {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } = useServerDocumentContext();
  return (
    <html lang="en" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover"
        />
        <meta name="color-scheme" content="light dark" />
        <meta
          name="description"
          content="FLEXON, the sports ecosystem: live scores, tournaments, entries, courts, events and venues."
        />
        <title>FLEXON</title>
        <ScrollViewStyleReset />
        {process.env.NODE_ENV === 'production' ? (
          <script dangerouslySetInnerHTML={{ __html: registerServiceWorker }} />
        ) : null}
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
