import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProfessionalSummary from "./ProfessionalSummary";

describe("ProfessionalSummary", () => {
  it("renders the profile role and summary", () => {
    render(<ProfessionalSummary />);

    expect(
      screen.getByRole("heading", { name: "Fullstack Software Engineer" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "5 years of software development experience across diverse industries, including vendor services, automotive, and fintech, with exposure to different business environments, technologies, and software development practices.",
      ),
    ).toBeInTheDocument();
  });
});
