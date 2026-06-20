# Studio Atlas Portfolio Platform

Studio Atlas Portfolio Platform is a single-page React application for showcasing creative projects. Users can browse featured work, search projects, add new projects with a form, and open a detail page for each project.

## Features

- Landing page with a responsive project grid
- Search input that filters projects dynamically
- Controlled form for adding new projects
- Starter project data loaded with `fetch` from `public/projects.json`
- Client-side routing for project detail pages
- Reusable component structure
- Responsive styling inspired by a modern creative agency portfolio
- Unit tests for rendering, search, form submission, and routing

## Component Tree

```text
App
  Header
  Routes
    Home
      SearchBar
      ProjectGrid
        ProjectCard
      ProjectForm
    ProjectDetails
```

`App` owns the project list and search state because both the landing page and detail pages need access to project data. `Home` receives filtered projects and event handlers as props, then passes those props to smaller reusable components.

## Setup

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

Run tests:

```bash
npm run test
```

## Known Limitations

New projects are added to React state only. They appear immediately in the app, but they are not saved after refresh. A future improvement would be posting new projects to a JSON server or backend API.
