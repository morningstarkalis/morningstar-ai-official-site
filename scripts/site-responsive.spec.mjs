import { test, expect } from "@playwright/test";
import path from "node:path";
import { mkdir } from "node:fs/promises";

const baseURL = process.env.SITE_BASE_URL || "http://127.0.0.1:8787";
const screenshotsDir = path.join(process.cwd(), "artifacts", "responsive");
const routes = [
  { path: "/", label: "home" },
  { path: "/creator.html", label: "creator" },
  { path: "/book.html", label: "book" },
  { path: "/contact.html", label: "contact" },
  { path: "/privacy.html", label: "privacy" },
  { path: "/terms.html", label: "terms" }
];
const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1365, height: 900 }
];

await mkdir(screenshotsDir, { recursive: true });

for (const route of routes) {
  for (const viewport of viewports) {
    test(`${route.label} renders at ${viewport.name} (${viewport.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      const pageErrors = [];
      page.on("pageerror", error => pageErrors.push(error.message));

      const response = await page.goto(new URL(route.path, baseURL).toString(), {
        waitUntil: "domcontentloaded",
        timeout: 30000
      });
      expect(response, "navigation should return an HTTP response").not.toBeNull();
      expect(response.status(), "page should return HTTP 200").toBe(200);
      await expect(page.locator("body")).toBeVisible();
      await expect(page.locator("body")).not.toBeEmpty();

      const layout = await page.evaluate(() => ({
        viewportWidth: window.innerWidth,
        htmlClientWidth: document.documentElement.clientWidth,
        htmlScrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        title: document.title,
        overflowNodes: [...document.querySelectorAll("body *")].map(el => {
          const r = el.getBoundingClientRect();
          return { tag: el.tagName, id: el.id, className: typeof el.className === "string" ? el.className : "", text: (el.innerText || "").slice(0, 90), left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width), scrollWidth: el.scrollWidth, clientWidth: el.clientWidth };
        }).filter(x => x.right > window.innerWidth + 1 || x.left < -1 || x.scrollWidth > x.clientWidth + 4).sort((a,b) => b.right-a.right).slice(0, 25)
      }));
      await page.screenshot({
        path: path.join(screenshotsDir, `${route.label}-${viewport.name}.png`),
        fullPage: false,
        animations: "disabled"
      });
      if (layout.htmlScrollWidth > layout.htmlClientWidth + 1 || layout.bodyScrollWidth > layout.htmlClientWidth + 1) {
        console.log("RESPONSIVE_OVERFLOW", route.path, viewport.name, JSON.stringify(layout));
      }
      expect(layout.title.trim(), "page title should not be blank").not.toBe("");
      expect(layout.htmlScrollWidth, "document must not overflow horizontally").toBeLessThanOrEqual(layout.htmlClientWidth + 1);
      expect(layout.bodyScrollWidth, "body must not overflow horizontally").toBeLessThanOrEqual(layout.htmlClientWidth + 1);
      expect(pageErrors, "page should not throw uncaught JavaScript errors").toEqual([]);

      if (route.path === "/") {
        await expect(page.locator('a[href="/creator.html"]').first()).toBeAttached();
        await expect(page.locator(".brand-status-note strong")).toContainText("VORLYNTA AI");
      }
      if (route.path === "/creator.html") {
        await expect(page.getByText("陳晨星", { exact: false }).first()).toBeVisible();
      }

      await page.screenshot({
        path: path.join(screenshotsDir, `${route.label}-${viewport.name}.png`),
        fullPage: false,
        animations: "disabled"
      });
    });
  }
}
