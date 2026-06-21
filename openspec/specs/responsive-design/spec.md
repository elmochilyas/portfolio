# Purpose

Defines responsive design principles and mobile-first behavior so the portfolio is intentionally designed on every viewport, not a compressed desktop layout.

## Requirements

### Requirement: Mobile-first intentional design
Responsive layouts SHALL be designed mobile-first: the base styles target mobile, and larger viewports receive progressive enhancements. Mobile MUST feel intentionally designed, not like a compressed desktop layout.

#### Scenario: Mobile is the base
- **WHEN** styles are written for a component
- **THEN** the base (unprefixed) styles target mobile and `sm`/`md`/`lg` prefixes add enhancements for larger viewports

#### Scenario: Mobile does not look compressed
- **WHEN** the page is viewed on a mobile viewport
- **THEN** spacing, type scale, and layout reflect an intentional mobile composition, not a scaled-down desktop grid

### Requirement: Defined breakpoint strategy
The design system SHALL define a breakpoint set aligned with Tailwind defaults and document the layout intent at each breakpoint. Custom breakpoints MUST NOT diverge from Tailwind defaults without design justification.

#### Scenario: Breakpoints align with Tailwind
- **WHEN** responsive utilities are applied
- **THEN** they use the documented Tailwind-aligned breakpoints, and any divergence is justified in the design

### Requirement: No horizontal overflow
The portfolio SHALL NOT produce horizontal scroll on any viewport from 320px upward. Content MUST respect the viewport and wrap or truncate as needed.

#### Scenario: Narrow viewport has no horizontal scroll
- **WHEN** the page is viewed at a 320px viewport width
- **THEN** no horizontal scrollbar appears and no element exceeds the viewport width

### Requirement: Touch-friendly tap targets
Interactive targets on mobile SHALL meet a minimum touch size for accessibility. Tap targets smaller than the minimum MUST be enlarged or spaced so accidental taps are prevented.

#### Scenario: Tap target meets minimum size
- **WHEN** an interactive element is rendered on mobile
- **THEN** its tappable area meets the defined minimum size, or spacing around it prevents accidental taps
