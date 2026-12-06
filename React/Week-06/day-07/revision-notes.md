# Week 6 Day 7 - React + TypeScript Revision Notes

## 1. What is React?
React is a declarative JavaScript library for building interactive user interfaces out of small, reusable components. Instead of manually querying and mutating DOM nodes, you describe what the UI should look like for the current state and React updates the DOM efficiently.

## 2. Declarative vs Imperative UI
- Imperative (vanilla DOM): you step-by-step select elements (`document.getElementById`) and mutate their text, classes, or children.
- Declarative (React): you return JSX describing the UI for the given props and state, and React handles reconciling DOM updates.

## 3. React vs Angular vs Vue
- React: UI library focused on component composition, JSX/TSX, and a flexible ecosystem.
- Angular: full opinionated TypeScript framework with built-in routing, forms, and dependency injection.
- Vue: progressive framework using HTML-like templates and single-file components.

## 4. Single Page Application (SPA)
An SPA loads one base HTML page (`index.html`) and updates views dynamically via JavaScript without reloading the entire document on every navigation or interaction.

## 5. Virtual DOM and Render & Commit
React processes UI updates in three steps:
1. Trigger a render (initial mount or state setter call).
2. Render components (calling component functions to compute UI descriptions).
3. Commit changes to the browser DOM (applying only minimal necessary updates).

## 6. JSX vs TSX
- JSX: JavaScript XML syntax extension allowing HTML-like markup inside JS files (`.jsx`).
- TSX: TypeScript + JSX (`.tsx`), adding compile-time type checking for props, state, hooks, and DOM events.

## 7. Core JSX Rules
- Return a single root parent element or Fragment (`<>...</>`).
- Close every tag, including self-closing elements (`<img />`, `<input />`).
- Use `className` instead of `class` and `htmlFor` instead of `for`.
- Embed JavaScript expressions inside `{}` curly braces.
- Name custom React components in PascalCase (`EmployeeCard`).

## 8. Props and Read-Only Guarantee
Props pass read-only data from parent components to children. Child components must never mutate props directly; instead, parents pass callback functions so children can request state updates.

## 9. Optional, Default, and `children` Props
- Optional props use `?` in TypeScript interfaces and default values in parameter destructuring (`title = "Default"`).
- `children: ReactNode` allows wrapping arbitrary nested JSX passed between opening and closing component tags.

## 10. State vs Normal Local Variables
Normal local variables reset on every re-render and changing them does not schedule a render. `useState` preserves values across renders and provides a setter function that triggers re-rendering.

## 11. State as a Snapshot and Functional Updates
State values stay fixed within a single render snapshot. When the next state depends on the previous state (especially across batched calls), use a functional updater:
```tsx
setCount((prev) => prev + 1)
```

## 12. Immutable Object and Array Updates
Always replace objects and arrays in state with new copies rather than mutating in place:
- Update object: `setEmployee((prev) => ({ ...prev, salary: 60000 }))`
- Add array item: `setEmployees((prev) => [...prev, newItem])`
- Delete array item: `setEmployees((prev) => prev.filter((item) => item.id !== id))`
- Update array item: `setEmployees((prev) => prev.map((item) => (item.id === id ? { ...item, ...changes } : item)))`

## 13. Event Handling and `preventDefault()`
Pass a function reference (`onClick={handleClick}` or `onClick={() => onDelete(id)}`) rather than calling it immediately during render. On form submission, call `event.preventDefault()` to stop full-page reloads.

## 14. Typing DOM Events in TypeScript
- Input change: `ChangeEvent<HTMLInputElement>`
- Select change: `ChangeEvent<HTMLSelectElement>`
- Form submit: `FormEvent<HTMLFormElement>`

## 15. Conditional Rendering Techniques
- `if / else` early returns for loading, error, or empty branches.
- Ternary (`condition ? <A /> : <B />`) for toggling between two outputs.
- Logical AND (`isReady && <Panel />`) for optional rendering (use `items.length > 0 && ...` to avoid rendering `0`).
- `return null` when a component should render nothing.

## 16. Rendering Lists and Keys
Use `.map()` to render arrays in JSX with a unique, stable `key` (such as `employee.id`). Avoid array indices in dynamic lists because insertions, deletions, and reordering shift indices and can misalign component identity.

## 17. Component Communication and Lifting State Up
- Parent -> Child: pass data via props.
- Child -> Parent: invoke typed callback props (`onDelete(id)`).
- Sibling -> Sibling: lift shared state to the closest common parent so a single source of truth drives all children.

## 18. Derived Data vs Redundant State
Do not duplicate values that can be computed during render. Totals, averages (`reduce()`), unique department counts (`new Set(...).size`), and filtered lists (`filter()`) should be derived directly from existing state.

## 19. Controlled Form Inputs
Controlled inputs bind `value` to React state and update it via `onChange`, allowing synchronous validation, submission resets, and clear error feedback.

## 20. Week 6 Self-Assessment

| Concept | Confidence (1-5) | Notes |
| :--- | :---: | :--- |
| React, JSX, and TSX | 5 / 5 | Solid understanding of rules and expressions |
| Components and typed props | 5 / 5 | Comfortable composing components with interfaces |
| State and `useState` | 5 / 5 | Using functional updates and immutable patterns |
| Event handling & forms | 5 / 5 | Typed `ChangeEvent`, `FormEvent`, and validation |
| Conditional rendering | 5 / 5 | Early returns, ternary, `&&`, and `null` |
| Lists, keys, and callbacks | 5 / 5 | Stable IDs, lifting state, derived filtering |
