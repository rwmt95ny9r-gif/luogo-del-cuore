import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { site } from "../src/config";

for (const width of [320, 390, 768, 1440]) {
  test("Layout und Navigation bei " + width, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    if (width <= 1000) await page.getByRole("button", { name: "Menü" }).click();
    await page.locator("#nav").getByText("Philosophie").click();
    await expect(page).toHaveURL(/#philosophie$/);
    await expect.poll(() => page.locator("header").evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(0);
    expect(await page.locator("#philosophie").evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(await page.locator("header").evaluate(el => el.getBoundingClientRect().bottom - 1));
    for (const image of await page.locator("figure img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate((node) => (node as HTMLImageElement).naturalWidth),
        )
        .toBeGreaterThan(0);
      await expect(image).toHaveAttribute("alt", /.+/);
    }
    await page.locator("summary").first().click();
    await expect(page.locator("details").first()).toHaveAttribute("open", "");
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: info.outputPath("startseite.png"),
      fullPage: true,
    });
    await page.locator(".hero .button").click();
    await expect(page).toHaveURL(/#kontakt$/);
    await expect(page.locator("#kontakt .contact-mail")).toHaveAttribute(
      "href", "mailto:" + site.contactEmail,
    );
    await expect(page.locator("footer .footer-mail")).toHaveAttribute(
      "href", "mailto:" + site.contactEmail,
    );
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    for (const slug of ["impressum", "datenschutz"]) {
      await page.goto("./" + slug + ".html");
      await expect(
        page.getByText("Interner Entwurf", { exact: true }),
      ).toBeVisible();
      if (slug === "impressum") {
        await expect(page.locator("main").getByRole("link", { name: site.contactEmail })).toHaveAttribute(
          "href", "mailto:" + site.contactEmail,
        );
      }
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href", site.productionUrl + slug + ".html",
      );
      await page.getByText("Zur Startseite").click();
    }
  });
}
test("Anfrage bleibt lokal und lässt sich kopieren und speichern", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("./");
  const requests: string[] = [];
  page.on("request", (req) => {
    const allowed = [
      "favicon.svg",
      ...[0, 1, 2, 3].map((i) => "images/interior-" + i + ".webp"),
    ];
    if (
      req.method() !== "GET" ||
      !allowed.some((path) => req.url() === new URL(path, page.url()).href)
    )
      requests.push(req.url());
  });
  const generate = page.locator("#generate");
  await generate.click();
  await expect(page.locator("#status")).toContainText("Name");
  await page.locator("#name").fill("Testgast");
  await page.locator("#email").fill("falsch");
  await generate.click();
  await expect(page.locator("#status")).toContainText("gültige E-Mail");
  await page.locator("#email").fill("test@example.org");
  await page.locator("#message").fill("Licht im Wohnzimmer");
  await generate.click();
  const preview = await page.locator("#output").innerText();
  expect(preview).toContain("Licht im Wohnzimmer");
  await page.locator("#copy").click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    preview,
  );
  const downloaded = page.waitForEvent("download");
  await page.locator("#save").click();
  const path = await (await downloaded).path();
  expect(await readFile(path!, "utf8")).toBe(preview);
  await page.locator("#message").fill("Neue Idee");
  await expect(page.locator("#result")).toBeHidden();
  expect(requests).toEqual([]);
});

test("Produktionsmetadaten und Entwurfsstatus", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", site.productionUrl);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", site.productionUrl);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", site.productionUrl + "images/interior-0.webp");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex,nofollow");
});

for (const slug of ["", "impressum.html", "datenschutz.html", "menschen.html"]) {
  test("Fixierte Navigation und Nach-oben-Pfeil: " + (slug || "Startseite"), async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 440 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("./" + slug);
    const header = page.locator("header");
    const arrow = page.getByRole("button", { name: "Nach oben", exact: true });
    const menu = page.getByRole("button", { name: "Menü" });
    await expect(arrow).toBeHidden();
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(arrow).toBeVisible();
    await expect.poll(() => header.evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(0);
    await expect(header.locator(".brand")).toBeVisible();
    await menu.click();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#nav")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await arrow.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(arrow).toBeHidden();
    if (slug) {
      await menu.click();
      await page.locator("#nav").getByText("Philosophie").click();
      await expect(page).toHaveURL(/#philosophie$/);
    }
  });
}
test("Musterimpressum enthält markierte Platzhalter", async ({ page }) => {
  await page.goto("./impressum.html");
  await expect(page.getByText("Musterimpressum · Platzhalter")).toBeVisible();
  await expect(page.getByText("[Name / Firma und Rechtsform]", { exact: false })).toBeVisible();
  await expect(page.getByText("[Straße und Hausnummer]", { exact: false })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex,nofollow");
});

for (const width of [320, 390, 768, 1440]) {
  test("Menschen-Seite ist erreichbar und responsiv: " + width, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    if (width <= 1000) await page.getByRole("button", { name: "Menü" }).click();
    await page.locator("#nav").getByRole("link", { name: "Menschen", exact: true }).click();
    await expect(page).toHaveURL(/menschen\.html$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("#nav a[aria-current=page]")).toHaveText("Menschen");
    await expect(page.locator(".person")).toHaveCount(2);
    await expect(page.getByText("[Name folgt]", { exact: true })).toHaveCount(2);
    for (const image of await page.locator(".person-photo img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex,nofollow");
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({path: info.outputPath("menschen.png"), fullPage: true});
    await page.locator("main").getByRole("link", { name: /Ciao sagen/ }).click();
    await expect(page).toHaveURL(/#kontakt$/);
  });
}
