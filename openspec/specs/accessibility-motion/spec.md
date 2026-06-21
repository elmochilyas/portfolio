# Purpose

Defines accessibility expectations and reduced-motion behavior for the portfolio foundation, ensuring the site is usable by keyboard and screen-reader users and respects motion preferences.

## Requirements

### Requirement: Semantic structure and landmarks
The app shell SHALL use semantic HTML landmarks (header, main, footer, and nav where applicable) and a heading hierarchy in document order. Generic container elements MUST NOT be used where a semantic landmark is appropriate.

#### Scenario: Landmarks are semantic
- **WHEN** the page skeleton is inspected
- **THEN** header, main, and footer are semantic elements and headings follow a single h1 followed by ordered sub-headings

### Requirement: Keyboard focus and visible focus
All interactive elements SHALL be keyboard reachable and MUST show a visible focus indicator. Focus order MUST follow document order.

#### Scenario: Keyboard reachable with visible focus
- **WHEN** a user navigates with the keyboard
- **THEN** every interactive element is reachable in document order and shows a visible focus ring

### Requirement: Color contrast meets WCAG AA
Text and interactive elements SHALL meet WCAG AA contrast ratios against their background in the dark editorial palette. The token palette MUST be validated for AA compliance before section content is built on top of it.

#### Scenario: Body text meets AA
- **WHEN** body text is rendered on its background
- **THEN** the contrast ratio meets WCAG AA (4.5:1 for normal text)

#### Scenario: Large text and UI boundaries meet AA
- **WHEN** large text or UI component boundaries are rendered
- **THEN** the contrast ratio meets WCAG AA (3:1 for large text and UI components)

### Requirement: Reduced-motion behavior
The foundation SHALL honor `prefers-reduced-motion: reduce` by disabling or minimizing non-essential motion. Any CSS-based transition or animation introduced by the foundation MUST be suppressed under reduced-motion.

#### Scenario: Reduced motion suppresses animation
- **WHEN** a user has `prefers-reduced-motion: reduce` set
- **THEN** all non-essential transitions and animations are reduced or removed

### Requirement: Motion is purposeful and deferred
The foundation SHALL NOT introduce animation libraries (Motion, React Three Fiber, GSAP). Motion implementation is deferred to a later proposal. Any motion present in the foundation MUST be CSS-only and MUST improve understanding rather than decorate.

#### Scenario: No animation library is installed
- **WHEN** the foundation dependencies are inspected
- **THEN** no Motion, React Three Fiber, or GSAP package is present

#### Scenario: CSS motion is purposeful only
- **WHEN** a CSS transition is added in the foundation
- **THEN** it conveys a state change or spatial relationship, and is suppressed under reduced-motion
