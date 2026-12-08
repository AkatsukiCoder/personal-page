import { describe, expect, it } from "vitest";
import { antdTheme, colors } from "./colors";

describe("Ant Design theme", () => {
  it("uses the shared palette for primary, surface, layout, and border tokens", () => {
    expect(antdTheme.token).toMatchObject({
      colorPrimary: colors.primary,
      colorBgContainer: colors.surface,
      colorBgLayout: colors.background,
      colorBorder: colors.border,
    });
  });
});
