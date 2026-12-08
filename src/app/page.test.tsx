import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Page from "./page";

describe("Page", () => {
  it("renders the portfolio application", () => {
    render(<Page />);

    expect(
      screen.getByRole("heading", { name: "Chiang Jia Qi" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Fullstack Software Engineer" }),
    ).toBeInTheDocument();
  });
});
