import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { workExperience } from "../data/portfolio";
import WorkExperienceTimeline from "./WorkExperienceTimeline";

describe("WorkExperienceTimeline", () => {
  it.each(workExperience)("renders the $company experience", (experience) => {
    render(<WorkExperienceTimeline />);

    const experienceItem = screen
      .getByText(experience.period)
      .closest(".experience-item");

    expect(experienceItem).toHaveTextContent(experience.role);
    expect(experienceItem).toHaveTextContent(`Company: ${experience.company}`);
    expect(experienceItem).toHaveTextContent(experience.summary);

    for (const highlight of experience.highlights ?? []) {
      expect(experienceItem).toHaveTextContent(highlight);
    }
  });
});
