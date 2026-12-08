import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TitleDetailSection from "./TitleDetailSection";

describe("TitleDetailSection", () => {
  it("labels its section with the supplied title", () => {
    render(
      <TitleDetailSection title="Example">
        <p>Section content</p>
      </TitleDetailSection>,
    );

    expect(screen.getByRole("region", { name: "Example" })).toHaveTextContent(
      "Section content",
    );
  });
});
