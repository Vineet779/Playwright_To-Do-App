import { test, expect } from "@playwright/test";

test("test To-Do App Demo @sanity", async ({ page }) => {
    await page.goto("https://todomvc.com/examples/react/dist/");
    await expect(page.locator("h3")).toBeVisible();
    await page.getByTestId("text-input").click();
    await page.getByTestId("text-input").fill("Buy Groceries");
    await page.getByTestId("text-input").press("Enter");
    await page.getByTestId("text-input").fill("Pay Bills");
    await page.getByTestId("text-input").press("Enter");
    await page.getByTestId("text-input").fill("Go for a Walk");
    await page.getByTestId("text-input").press("Enter");
    await page.getByTestId("text-input").fill("Rest");
    await page.getByTestId("text-input").press("Enter");
    await page.getByTestId("text-input").fill("Play");
    await page.getByTestId("text-input").press("Enter");
    //await expect(page.getByRole("button", { name: "x" })).toBeVisible();
    await page.getByRole("listitem").filter({ hasText: "Buy Groceries" }).getByTestId("todo-item-toggle").check();
    await page.getByRole("listitem").filter({ hasText: "Rest" }).getByTestId("todo-item-toggle").check();
    await page.getByRole("link", { name: "Active" }).click();
    await page.getByRole("link", { name: "Completed" }).click();
    await page.getByRole("link", { name: "Active" }).click();
    await expect(page.getByRole("listitem").filter({ hasText: "Play" }).getByTestId("todo-item-toggle")).toBeVisible();
    await expect(page.getByTestId("todo-list")).toContainText("Go for a Walk");
    await page.getByRole("button", { name: "Clear completed" }).click();
    await page.getByRole("link", { name: "All" }).click();
    await expect(page.locator(".todo-list li")).toHaveCount(3);
});
