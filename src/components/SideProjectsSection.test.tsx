import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SideProjectsSection from "./SideProjectsSection";

describe("SideProjectsSection", () => {
  it("reveals a project's details when expanded", async () => {
    render(<SideProjectsSection />);

    fireEvent.click(screen.getByText("Food Spinner"));

    expect(await screen.findAllByText("URL: add later")).toHaveLength(1);
  });
});
