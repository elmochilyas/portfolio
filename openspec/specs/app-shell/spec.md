# Purpose

Defines the global app shell, root layout, one-page structural skeleton, and file/folder organization conventions for the portfolio. This capability ensures every later section has a stable structural contract to build on.

## Requirements

### Requirement: Root layout provides the global shell
The portfolio SHALL provide a single root App Router layout that renders the `<html>` and `<body>` elements, sets the document language, applies the dark editorial theme as the default, and wraps children in a single global app-shell container. The root layout MUST NOT render any portfolio section content.

#### Scenario: Root layout renders only the shell
- **WHEN** the root layout is rendered
- **THEN** it outputs `<html lang="...">` and `<body>` with the dark editorial theme applied and one global shell wrapper around children, and no Hero, About, Featured projects, Skills, Development workflow, or Contact content is present

#### Scenario: Default theme is dark editorial
- **WHEN** a visitor loads the page with no explicit theme preference
- **THEN** the dark editorial palette is applied by default

### Requirement: One-page structural skeleton with semantic landmarks
The portfolio SHALL be served as a single page route (`/`) containing a semantic landmark skeleton (header, main, footer) with reserved, empty section placeholders for the planned sections. Each placeholder MUST be marked TODO and MUST NOT contain final content.

#### Scenario: Page route renders the skeleton only
- **WHEN** the `/` route is rendered
- **THEN** the document contains semantic landmarks (header, main, footer) and reserved section placeholders, and every placeholder is visibly marked TODO with no final copy

#### Scenario: No invented section content
- **WHEN** the foundation is inspected
- **THEN** no Hero, About, Featured projects, Skills, Development workflow, or Contact final content exists; all section content is deferred and marked TODO

### Requirement: File and folder organization conventions
The portfolio source SHALL follow a documented folder structure that separates app routes, shared UI components, design tokens, libraries, styles, and a reserved content area for future controlled content packets. The structure MUST be enforced by convention so later section proposals do not reorganize the foundation.

#### Scenario: New section proposal follows the structure
- **WHEN** a later proposal adds a section component
- **THEN** it is placed under the documented shared-components directory and registered in the page skeleton without reorganizing the foundation

#### Scenario: Content is isolated from UI
- **WHEN** a controlled content packet arrives in a later proposal
- **THEN** it is placed in the reserved content area and consumed by components, never inlined into the shell or token layer

### Requirement: Foundation excludes final content
The foundation SHALL NOT introduce any CV-derived copy, project content, metrics, employment history, client names, or seniority claims. Any unknown or not-yet-approved fact MUST be marked TODO.

#### Scenario: Missing content is marked TODO
- **WHEN** a required piece of content is not yet approved
- **THEN** the foundation renders a TODO marker instead of invented copy

#### Scenario: No CV-derived copy in the foundation
- **WHEN** the foundation files are inspected
- **THEN** no text has been derived from or rewritten out of the CV; the CV is treated as a raw source only and is not read by this proposal
