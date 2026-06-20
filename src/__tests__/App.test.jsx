import "@testing-library/jest-dom/vitest";
import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test } from "vitest";
import App from "../App";

afterEach(() => {
  cleanup();
});

function renderApp(initialEntries = ["/"]) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <App />
    </MemoryRouter>
  );
}

test("renders the landing page projects", () => {
  renderApp();

  expect(screen.getByText("Studio Atlas")).toBeInTheDocument();
  expect(screen.getByText("Northline Brand System")).toBeInTheDocument();
  expect(screen.getByText("Luma Commerce Redesign")).toBeInTheDocument();
});

test("filters projects with the search input", async () => {
  const user = userEvent.setup();
  renderApp();

  await user.type(screen.getByLabelText(/search projects/i), "campaign");

  expect(screen.getByText("Good Harbor Campaign Site")).toBeInTheDocument();
  expect(screen.queryByText("Northline Brand System")).not.toBeInTheDocument();
});

test("adds a new project from the form", async () => {
  const user = userEvent.setup();
  renderApp();

  await user.type(screen.getByLabelText(/project title/i), "Launch Kit");
  await user.type(screen.getByLabelText(/category/i), "Web Strategy");
  await user.type(screen.getByLabelText(/short summary/i), "A practical launch system.");
  await user.click(screen.getByRole("button", { name: /add project/i }));

  expect(screen.getByText("Launch Kit")).toBeInTheDocument();
});

test("renders a project detail route", () => {
  renderApp(["/projects/brand-system"]);

  expect(screen.getByRole("heading", { name: "Northline Brand System" })).toBeInTheDocument();
  expect(screen.getByText(/flexible logo system/i)).toBeInTheDocument();
});
