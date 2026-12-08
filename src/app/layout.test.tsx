import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import RootLayout, { metadata } from "./layout";

describe("RootLayout", () => {
  it("provides the portfolio metadata", () => {
    expect(metadata.title).toBe("Chiang Jia Qi | Fullstack Software Engineer");
    expect(metadata.description).toContain("5 years of software development");
    expect(metadata.icons).toEqual({ icon: "/hat-girl.png" });
  });

  it("renders the document shell and its page content", () => {
    const markup = renderToStaticMarkup(
      <RootLayout>
        <main>Portfolio content</main>
      </RootLayout>,
    );

    expect(markup).toContain('<html lang="en">');
    expect(markup).toContain("<body>");
    expect(markup).toContain("<main>Portfolio content</main>");
  });
});
