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
    if (width < 700) await page.getByRole("button", { name: "Menü" }).click();
    await page.locator("#nav").getByText("Philosophie").click();
    await expect(page).toHaveURL(/#philosophie$/);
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
        await expect(page.getByRole("link", { name: site.contactEmail })).toHaveAttribute(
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
