/*
 * What must keep working before a push to main goes online. The tests avoid
 * counting projects or copying long texts, so that content can change freely.
 */
import { expect, test, type Page } from "@playwright/test";

/** Opens a page and waits until its scripts have loaded, so that clicks are heard. */
const open = (page: Page, path: string) => page.goto(path, { waitUntil: "networkidle" });

test.describe("home page", () => {
  test("is served in English, with the certification link", async ({ page }) => {
    const response = await open(page, "/");
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Software Engineer");
    await expect(page.getByRole("link", { name: /Oracle Certified Professional.*Verify/ })).toHaveAttribute("href", /catalog-education\.oracle\.com/);
  });

  test("has a French address of its own", async ({ page }) => {
    const response = await open(page, "/fr");
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Ingénieur Logiciel");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/fr$/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/og-fr\.png$/);
  });

  test("switches language and remembers the choice", async ({ page }) => {
    await open(page, "/");
    await page.getByRole("group", { name: "Language" }).getByRole("button", { name: "fr" }).click();
    await expect(page).toHaveURL(/\/fr$/);

    await page.goto("/");
    await expect(page).toHaveURL(/\/fr$/);

    await page.waitForLoadState("networkidle");
    await page.getByRole("group", { name: "Langue" }).getByRole("button", { name: "en" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("filters the projects", async ({ page }) => {
    await open(page, "/");
    const filters = page.getByRole("group", { name: "Filter projects" });
    const cards = page.locator("#projects article");
    const total = await cards.count();

    await filters.getByRole("button", { name: /AI Integration/ }).click();
    await expect(filters.getByRole("button", { name: /AI Integration/ })).toHaveAttribute("aria-pressed", "true");
    const shown = await cards.count();
    expect(shown).toBeGreaterThan(0);
    expect(shown).toBeLessThan(total);
    await expect(cards.filter({ hasText: "AI Integration" })).toHaveCount(shown);

    await filters.getByRole("button", { name: /^All/ }).click();
    await expect(cards).toHaveCount(total);
  });
});

test.describe("terminal", () => {
  test("answers commands from the page content", async ({ page }) => {
    await open(page, "/");
    const terminal = page.locator("#terminal");
    const input = terminal.getByRole("textbox", { name: "Type a command" });
    const screen = terminal.getByRole("log");

    await input.fill("projects");
    await input.press("Enter");
    await expect(screen).toContainText("Java for Everyone");

    await input.fill("nonsense");
    await input.press("Enter");
    await expect(screen).toContainText("command not found: nonsense");

    await input.press("ArrowUp");
    await expect(input).toHaveValue("nonsense");

    await terminal.getByRole("button", { name: "clear", exact: true }).click();
    await expect(screen).not.toContainText("Java for Everyone");
  });

  test("speaks French on the French page", async ({ page }) => {
    await open(page, "/fr");
    const terminal = page.locator("#terminal");
    await terminal.getByRole("button", { name: "skills", exact: true }).click();
    await expect(terminal.getByRole("log")).toContainText("Backend");
    await expect(terminal.getByRole("textbox", { name: "Saisir une commande" })).toBeVisible();
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the top of the page is readable", async ({ page }) => {
    await page.goto("/");
    // opacity is inherited visually: check the whole chain above the title
    const opacity = await page.locator("h1").evaluate((title) => {
      let value = 1;
      for (let node: Element | null = title; node; node = node.parentElement) value *= Number(getComputedStyle(node).opacity);
      return value;
    });
    expect(opacity).toBe(1);
  });
});

test.describe("other addresses", () => {
  test("the CV is available in both languages", async ({ page, request }) => {
    await open(page, "/cv?lang=fr");
    await expect(page.getByRole("heading", { name: "Profil", exact: true })).toBeVisible();
    for (const language of ["EN", "FR"]) {
      const pdf = await request.get(`/cv/Ayoub_EL_MAALMI_CV_${language}.pdf`);
      expect(pdf.status()).toBe(200);
      expect(pdf.headers()["content-type"]).toContain("application/pdf");
    }
  });

  test("the case study is served in both languages", async ({ page }) => {
    await open(page, "/case-studies/java-for-everyone");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Java for Everyone");
    await expect(page.getByRole("link", { name: /Open the live site/ })).toHaveAttribute("href", /java-for-everyone\.cloud/);

    await page.getByRole("group", { name: "Language" }).getByRole("button", { name: "fr" }).click();
    await expect(page).toHaveURL(/\/fr\/case-studies\/java-for-everyone$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("plateforme d’étude");
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", /\/case-studies\/java-for-everyone$/);
  });

  test("the project card leads to the case study", async ({ page }) => {
    await open(page, "/");
    await page.getByRole("link", { name: "Read the case study" }).click();
    await expect(page).toHaveURL(/\/case-studies\/java-for-everyone$/);
    await page.getByRole("link", { name: "Back to the projects" }).click();
    await expect(page).toHaveURL(/\/#projects$/);
  });

  test("an unknown address gets the bilingual 404 page", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("link", { name: "Back to the portfolio" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Retour au portfolio" })).toHaveAttribute("href", "/fr");
  });

  test("security headers are sent", async ({ request }) => {
    const headers = (await request.get("/")).headers();
    expect(headers["strict-transport-security"]).toContain("max-age=");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("SAMEORIGIN");
    expect(headers["x-powered-by"]).toBeUndefined();
  });
});

/*
 * The mail service is always intercepted: these tests never send anything.
 * They need an image built with (any) NEXT_PUBLIC_EMAILJS_* values.
 */
test.describe("contact form", () => {
  async function submit(page: Page, trap: string) {
    const requests: string[] = [];
    await page.route("**/api.emailjs.com/**", (route) => {
      requests.push(route.request().url());
      return route.fulfill({ status: 200, body: "OK" });
    });
    await open(page, "/");
    const form = page.locator("#contact form");
    await form.locator('input[name="name"]').fill("Automated test");
    await form.locator('input[name="email"]').fill("test@example.com");
    await form.locator('textarea[name="message"]').fill("This message is intercepted and never sent.");
    if (trap) await form.locator('input[name="website"]').fill(trap);
    await form.getByRole("button", { name: "Send message" }).click();
    await expect(form.getByText("Message sent!")).toBeVisible();
    return requests;
  }

  test("sends one request for a visitor", async ({ page }) => {
    expect(await submit(page, "")).toHaveLength(1);
  });

  test("sends nothing when a robot fills the hidden field", async ({ page }) => {
    expect(await submit(page, "https://spam.example")).toHaveLength(0);
  });
});
