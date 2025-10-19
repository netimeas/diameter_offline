# Circle Diameter Checker

## Overview

This is a simple web application that allows users to draw a line in a circle and see how close it is to the actual diameter.

## Features

*   **Interactive Circle:** A circle is displayed on the screen.
*   **Line Drawing:** Users can draw a line within the circle using their mouse.
*   **Diameter Calculation:** The application calculates the length of the drawn line and compares it to the circle's actual diameter.
*   **Results Display:** The difference between the drawn line's length and the actual diameter is displayed to the user.
*   **Reset:** A button to clear the drawn line and try again.

## Design

*   **Layout:** A clean, centered layout with the circle as the main focus.
*   **Color Scheme:** A modern, dark theme with accent colors for interactivity.
*   **Typography:** Clear and readable fonts.
*   **Interactivity:** Visual feedback when drawing the line.

## Plan

1.  **Setup:**
    *   Create `blueprint.md`.
    *   Clean up `App.tsx` and `App.css`.
    *   Create component and style directories.

2.  **Circle Component:**
    *   Create a `CircleCanvas` component.
    *   Render a `<canvas>` element.
    *   Draw a circle on the canvas.

3.  **Drawing Logic:**
    *   Implement `mousedown`, `mousemove`, and `mouseup` event handlers to draw a line.
    *   Store the start and end coordinates of the line.

4.  **Calculation Logic:**
    *   Calculate the length of the drawn line.
    *   Calculate the difference between the drawn line and the diameter.

5.  **UI/UX:**
    *   Display the results.
    *   Add a "Reset" button.
    *   Add instructions for the user.
    *   Apply modern styling.
