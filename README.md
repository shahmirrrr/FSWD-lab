# Full Stack Web Development - Lab 2

## Topic
Advanced CSS and Bootstrap Flex Utilities — Section C.

## Author
Student name: ____________________
Student ID: ____________________

## Technologies Used
HTML5, CSS3, Bootstrap 5.3.3, and JavaScript for experiment controls.
Development/submission tools: VS Code, Git, and GitHub.

## Project Description
This project implements the supplied lab starter with navigation, a hero/profile,
skills, projects, Bootstrap Flex utilities, positioning, contact, and a footer.
The experiment panel implements all seven tasks without repeatedly editing files.
The original row direction and other starter settings are restored on reload.

## Run
Open `index.html` in a browser, or use VS Code's Live Server extension.
Internet access is required for Bootstrap and the sample Unsplash images supplied
by the lab. No build step is needed. The photographs are illustrative sample content.
Fill in your name and student ID above before submission.

## Concepts Covered and Implementation

| Concept | Implementation |
| --- | --- |
| Advanced CSS | Gradients on `.hero-section`; shadows and rounded corners on cards; `object-fit: cover` on images |
| CSS Flexbox | `.hero-content`, `.skills-container`, `.project-container` |
| Relative positioning | `.profile-image-container`, `.profile-card`, `.position-card` |
| Absolute positioning | `.online-badge`, `.featured-badge`, profile pseudo-element |
| Fixed positioning | `.back-to-top` remains at the viewport's lower-right corner |
| Sticky positioning | Bootstrap `.sticky-top` keeps the navigation at the top during scrolling |
| Display properties | `.display-demo` with flex, block, inline, inline-block, and none options |
| Pseudo-elements | `.section-heading h2::after` underline and `.profile-card::before` label |
| Filters | Profile saturation; project grayscale, blur, brightness, contrast, saturation |
| Transitions/transforms | Skill lift, project lift/scale, and image zoom |
| Bootstrap Flex | `d-flex justify-content-between align-items-center flex-wrap gap-3` |
| Responsive layout | Media query at 768px; wrapping cards, stacking hero, collapsing navigation |

## Completed Lab Tasks and Explanations

### Task 1 — Flexbox Alignment
`center` groups items in the middle. `space-between` places the first and last
items at opposite edges and distributes remaining space between items.
`space-around` gives each item equal surrounding space, so interior spaces are
twice the edge spaces. `space-evenly` makes edge and interior spaces equal.
The existing `gap: 20px` still provides a minimum gap.

The starter's `flex: 1 1 200px` allows skills to grow and consume free space;
there may therefore be little or no visible difference between these values.
Enable “Use fixed skill widths” to use `flex: 0 1 200px` and reveal the difference
on a wide screen. Distribution is calculated independently for each flex line.

### Task 2 — Flex Direction
`column` places skill boxes vertically; the main axis becomes vertical and the
cross axis horizontal. Consequently, `justify-content` works vertically and
`align-items` horizontally. The 200px flex basis now applies to the main-axis
height instead of width. Returning to `row` restores horizontal layout with wrapping.

### Task 3 — Positioning
With `position: absolute`, the Online badge is removed from normal flow and its
bottom/right offsets are measured from the positioned image container.
With `position: relative`, it participates in normal flow, reserves its original
space, and is offset from its own normal position. The same `bottom: 15px` and
`right: 10px` move it up and left from that position, so it no longer stays
anchored to the image corner. Relative positioning on the parent establishes
the containing block for an absolutely positioned descendant.

### Task 4 — Pseudo-element
`::before` generates content before the element's ordinary content; `::after`
generates it after that content. Both are generated children, not extra HTML nodes.
In this particular lab, retaining `position: absolute; top: -12px; left: 25px`
means the PROFILE label appears at the same coordinates for either pseudo-element.
Its generated order changes, but the offsets determine its visible position.
Without absolute positioning, before/after placement would be visibly different.
The control activates only one label at a time.

### Task 5 — Filter
`grayscale(100%)` removes image color, `blur(3px)` softens image detail, and
`brightness(70%)` reduces brightness to 70% of the original. Extra controls
demonstrate `contrast(150%)`, `saturate(200%)`, and `none`.
Move the pointer away from the second project image to inspect the selected
filter: hovering intentionally restores the unfiltered image, as in the starter.
Filters affect appearance without changing the image's layout dimensions.

### Task 6 — Transform
`translateY(-10px)` moves the hovered project card upward by 10px.
`scale(1.05)` enlarges it to 105% around its center by default. Neither transform
reflows surrounding content. `transition: transform 0.3s ease` animates the change;
the transform specifies the resulting appearance. The project image separately
zooms with `scale(1.08)` and is clipped by its wrapper's `overflow: hidden`.
The explanatory `ranslate(-10px)` typo in the PDF is corrected to `translateY(-10px)`.

### Task 7 — Bootstrap Flex
`justify-content-between`, `justify-content-center`, `justify-content-around`,
and `justify-content-evenly` apply the corresponding Flexbox alignment values.
The control swaps the actual Bootstrap class on `.bootstrap-demo`.
`d-flex` enables flex layout, `align-items-center` centers the cross axis,
`flex-wrap` permits additional lines, and `gap-3` adds 1rem of spacing with
Bootstrap's default root font size. Main/cross axes depend on flex direction.
At widths up to 768px the items are full width, so alignment changes are most
visible on desktop. Custom CSS and Bootstrap utilities use the same CSS layout
mechanism; utilities provide predefined classes.

### Additional Display Experiment

| Value | Observation |
| --- | --- |
| `block` | Starts a new line; auto width normally fills the available width. The demo keeps its explicit 240px width. |
| `inline` | Participates in the text line; explicit width/min-height do not size a normal non-replaced inline box. |
| `inline-block` | Participates inline while supporting width and height constraints. |
| `flex` | Creates a block-level flex container and lays its children out as flex items. |
| `none` | Removes the demonstration and its children from rendering and layout; adjacent content closes the space. |

## Verification
Verified in headless Microsoft Edge on 22 September 2026:

| Viewport | Result |
| --- | --- |
| Desktop, 1920 × 1080 | No horizontal overflow; hero uses a row; Bootstrap and all images loaded |
| Tablet, 768 × 1024 | No horizontal overflow; hero stacks; Bootstrap and all images loaded |
| Mobile, 375 × 667 | No horizontal overflow; hero stacks; navigation toggle opens successfully |

All experiment control options passed computed-style checks, including the
three assigned filters, both pseudo-elements, positioning, direction, display,
transform selection, and Bootstrap alignment classes. No JavaScript page errors
were reported. The mobile full-page screenshot was also visually reviewed.
Tests verify transform selection; they do not measure animation timing.

## Git and GitHub Submission
The repository is local to this `Lab02` folder. The project is intended for a
repository named `full-stack-lab-02`. To publish after creating that repository:

```powershell
cd C:\Users\user\Downloads\Lab02
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git branch -M main
git push -u origin main
git remote -v
git status
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your actual repository URL.
GitHub publication is pending until that destination and authenticated access
are available. Do not treat a local commit as proof of a successful push.
