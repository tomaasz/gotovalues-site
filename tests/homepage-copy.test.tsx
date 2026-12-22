import "global-jsdom/register";

import React from "react";
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, mock, test } from "node:test";
import assert from "node:assert/strict";

import { DrawingSheet, PackagesSheet, PartsListSheet, ToolCategoriesSheet } from "../src/components/home/home-sheets";
import { SheetTabs } from "../src/components/home/sheet-tabs";
import { ContactForm } from "../src/components/contact-form";
import { SiteHeader } from "../src/components/site-header";
import { Footer } from "../src/components/footer";

describe("homepage copy", () => {
  afterEach(() => {
    cleanup();
    mock.restoreAll();
  });

  test("keeps the first viewport clean with H1-C, audience split, CTA to #kontakt, and no duplicate form", () => {
    const { container } = render(<DrawingSheet />);

    assert.equal(
      screen.getByRole("heading", { level: 1 }).textContent,
      "Aplikacja na miarę w dni, nie miesiące",
    );
    assert.equal(container.querySelectorAll("form").length, 0);
    const cta = screen.getByRole("link", { name: "Umów diagnozę" });
    assert.equal(cta.getAttribute("href"), "#kontakt");
    assert.ok(screen.getByText("Dla firm"));
    assert.ok(screen.getByText("Wsparcie IT i osoby prywatne"));
    assert.ok(
      screen
        .getAllByRole("link", { name: /Zobacz pakiety/ })
        .every((link) => link.getAttribute("href") === "#pakiety"),
    );
  });

  test("renders accepted packages without prices and illustrative tool categories", () => {
    render(
      <>
        <PackagesSheet />
        <ToolCategoriesSheet />
      </>,
    );

    for (const text of [
      "Diagnoza i prototyp",
      "cena ustalana przed startem",
      "Narzędzie wewnętrzne",
      "wycena po diagnozie",
      "Aplikacja z automatyzacją i AI",
      "audyt — wycena po rozmowie",
      "Ratunek po vibe codingu",
      "wycena indywidualna",
      "Opieka miesięczna",
      /Koszt diagnozy zaliczam na wdrożenie/,
      "AI tak, ale bezpiecznie",
    ]) {
      assert.ok(screen.getAllByText(text).length > 0, String(text));
    }
    assert.match(document.body.textContent ?? "", /charakter ilustracyjny/);
    assert.equal(/Cavi|Akta/.test(document.body.textContent ?? ""), false);
  });

  test("renders four offer pillars linking to dedicated service pages", () => {
    const { container } = render(<PartsListSheet />);

    assert.ok(screen.getByText("Automatyzacja i integracje"));
    assert.ok(screen.getByText("Dane i analityka"));
    assert.ok(screen.getByText("Aplikacje i oprogramowanie"));
    assert.ok(screen.getByText("Infrastruktura i wsparcie IT"));
    assert.ok(container.querySelector('a[href="/automatyzacja"]'));
    assert.ok(container.querySelector('a[href="/dane-i-analityka"]'));
    assert.ok(container.querySelector('a[href="/aplikacje"]'));
    assert.ok(container.querySelector('a[href="/wsparcie-it"]'));
  });

  test("submits the unchanged contact payload shape", async () => {
    const nativeFormData = globalThis.FormData;
    globalThis.FormData = window.FormData;
    let request: RequestInit | undefined;
    mock.method(global, "fetch", async (_input: string | URL | Request, init?: RequestInit) => {
      request = init;
      return new Response(JSON.stringify({ message: "ok" }), { status: 200 });
    });

    try {
      render(<ContactForm />);
      fireEvent.change(screen.getByLabelText(/W czym mogę pomóc/i), {
        target: { value: "Chcemy połączyć arkusze z pocztą i uporządkować kopie zapasowe." },
      });
      fireEvent.change(screen.getByLabelText(/Imię/i), { target: { value: "Tomasz" } });
      fireEvent.change(screen.getByLabelText(/E-mail/i), { target: { value: "tomasz@example.com" } });
      fireEvent.change(screen.getByLabelText(/Firma/i), { target: { value: "Gotova" } });

      const form = screen.getByRole("button", { name: "Wyślij wiadomość" }).closest("form")!;
      const reactPropsKey = Object.keys(form).find((key) => key.startsWith("__reactProps$"));
      assert.ok(reactPropsKey);
      const props = form[reactPropsKey as keyof typeof form] as {
        action: (formData: FormData) => Promise<void>;
      };
      await act(async () => {
        await props.action(new window.FormData(form));
      });

      assert.ok(request);
      assert.deepEqual(Object.keys(JSON.parse(String(request.body))).sort(), [
        "bot_field",
        "company",
        "email",
        "message",
        "name",
      ]);
      assert.equal(JSON.parse(String(request.body)).company, "Gotova");
    } finally {
      globalThis.FormData = nativeFormData;
    }
  });

  test("keeps the full contact form CTA and neutral automation + hardware/IT prompt", () => {
    render(<ContactForm />);

    assert.ok(screen.getByRole("button", { name: "Wyślij wiadomość" }));
    const placeholder = screen.getByLabelText(/W czym mogę pomóc/i).getAttribute("placeholder") ?? "";
    assert.match(placeholder, /przepisywanie danych|raporty|komputera|serwera|wsparcie IT/i);
    assert.equal(/rwie się Wi-Fi/i.test(placeholder), false);
  });

  test("omits product examples and removed legacy routes from homepage, header, and footer", () => {
    const { container } = render(
      <>
        <SiteHeader />
        <Footer />
      </>,
    );
    assert.equal(container.querySelector('a[href="/#produkty"]'), null);
    assert.equal(container.querySelector('a[href="/supportflow"]'), null);
    assert.equal(container.querySelector('a[href="/triageflow"]'), null);
    assert.equal(container.querySelector('a[href="/kalkulator-roi"]'), null);
    assert.ok(container.querySelector('a[href="/automatyzacja"]'));
    assert.ok(container.querySelector('a[href="/dane-i-analityka"]'));
    assert.ok(container.querySelector('a[href="/aplikacje"]'));
    assert.ok(container.querySelector('a[href="/wsparcie-it"]'));

    const homePageSource = readFileSync(new URL("../src/app/page.tsx", import.meta.url), "utf-8");
    assert.equal(/ProofSheet/.test(homePageSource), false);
  });

  test("updates the live formula bar and coordinate rulers when switching drawing revisions", () => {
    const { container } = render(
      <>
        <SheetTabs />
        <DrawingSheet />
      </>,
    );

    assert.equal(container.querySelectorAll(".gv-workbook-tab").length, 7);
    assert.match(container.querySelector(".gv-formula-expr")?.textContent ?? "", /=STAN_OBECNY/);
    assert.equal(container.querySelector(".gv-formula-ref")?.textContent, "A1:C2");

    const revB = screen.getByRole("radio", { name: /Integracje i raporty/i });
    fireEvent.click(revB);

    assert.match(container.querySelector(".gv-formula-expr")?.textContent ?? "", /=AUTOMATYZACJA/);
    assert.equal(container.querySelector(".gv-formula-ref")?.textContent, "B1:C3");
  });

  test("pre-selects the chosen package in ContactForm when clicking a package CTA", () => {
    render(
      <>
        <PackagesSheet />
        <ContactForm showPackageSelect />
      </>,
    );

    const select = screen.getByRole("combobox", { name: /Pakiet/i }) as HTMLSelectElement;
    assert.equal(select.value, "");

    const links = screen.getAllByRole("link", { name: /Wybierz do rozmowy/i });
    assert.equal(links.length, 5);
    fireEvent.click(links[1]);

    assert.equal(select.value, "Narzędzie wewnętrzne (wycena po diagnozie)");
  });
});
