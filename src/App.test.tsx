import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the profile header and portfolio sections", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: "Chiang Jia Qi" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "jqchiang0830@gmail.com" }),
    ).toHaveAttribute("href", "mailto:jqchiang0830@gmail.com");
    expect(screen.getByText("Kuala Lumpur, Malaysia")).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Fullstack Software Engineer" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Work experience" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Tech stack" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Education" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Language" }),
    ).toBeInTheDocument();
  });
});
