import { describe, expect, it } from "vite-plus/test";
import { page } from "vite-plus/test/browser";

import { render } from "../../../test/render";
import { ToastProvider, toastManager } from "./toast";

describe("toastManager", () => {
  it("draws an error as its short title only", async () => {
    await using _screen = await render(<ToastProvider>{null}</ToastProvider>);
    toastManager.add({
      type: "error",
      title: "Failed to send message",
      description: "The long technical reason stays out of sight",
    });

    await expect.element(page.getByText("Failed to send message")).toBeVisible();
    await expect.element(page.getByText("The long technical reason")).not.toBeInTheDocument();
  });

  it("draws no toast for info, closing it as it arrives", async () => {
    await using _screen = await render(<ToastProvider>{null}</ToastProvider>);
    toastManager.add({ type: "info", title: "Raised before the first render" });

    await expect.element(page.getByText("Raised before the first render")).not.toBeInTheDocument();
  });
});
