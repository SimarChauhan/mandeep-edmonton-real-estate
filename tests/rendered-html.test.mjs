import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the complete realtor website", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Mandeep Singh \| Edmonton Real Estate<\/title>/i);
  assert.match(html, /Move with/);
  assert.match(html, /confidence\./i);
  assert.match(html, /Edmonton &amp; surrounding communities/i);
  assert.match(html, /Royaltors Group · LPT Realty/i);
  assert.match(html, /Start a conversation/i);
  assert.match(html, /Homesbymand@gmail\.com/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("keeps the finished site and Pages deployment configuration in place", async () => {
  const [page, clientSite, layout, config, workflow, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/RealtorSite.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../next.config.ts", import.meta.url), "utf8"),
    readFile(new URL("../.github/workflows/deploy-pages.yml", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /dynamic = "force-static"/);
  assert.match(page, /<RealtorSite \/>/);
  assert.match(clientSite, /NEXT_PUBLIC_ASSET_BASE/);
  assert.match(clientSite, /mailto:Homesbymand@gmail\.com/);
  assert.match(layout, /NEXT_PUBLIC_SITE_URL/);
  assert.match(config, /output: isGitHubPages \? "export"/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
  assert.match(workflow, /path: dist\/pages/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);

  await access(new URL("../public/og.png", import.meta.url));
  await assert.rejects(access(new URL("../app/_sites-preview", root)));
});
