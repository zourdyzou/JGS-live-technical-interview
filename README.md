# File Explorer — Technical Interview Starter

Vite + React + TypeScript. Nothing else is installed, and you are free to add anything you want.

## Run it

```bash
npm install
npm run dev
```

In **CodeSandbox**: `File → Import` this folder (or drag the zip in). It detects Vite and starts
the dev server by itself. **StackBlitz** works the same way. Nothing needs configuring.

## What you are building

A file explorer for the hard-coded tree in `src/data.ts`. Right now `src/components/FileTree.tsx`
renders every node, fully expanded, with no interaction at all.

In priority order:

1. **Expand / collapse** folders. Files are leaves. One item is selected at a time.
2. **Search field** that filters by name, keeps the ancestors of a match visible, and highlights
   the matched part of the name.
3. **Keyboard**: a single tab stop for the whole tree, arrow keys to move and to open/close,
   `Home` / `End`, `Enter` to select.
4. **Screen reader**: correct tree roles, `aria-expanded`, `aria-selected`, and an announcement of
   how many results a search returned.
5. _Stretch, not expected:_ type-ahead, `*` to expand all siblings, persisted expansion state.

Items 1–4 are the exercise. Item 5 is a bonus.

## Ground rules

- MDN and the [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/)
  are allowed and encouraged. AI assistants are not.
- Please think out loud, and ask us anything you would ask a teammate.
- Styling is done for you in `src/styles.css`. Spend your time on behaviour, not on CSS — though
  you may need to add a class or two.
- Do not worry about finishing everything. We care more about how you reason than about how much
  you type.

## Files

```
src/
  main.tsx                  entry point
  App.tsx                   page shell, and where the search field goes
  data.ts                   the hard-coded tree, with ids already assigned
  types.ts                  FileNode
  styles.css                all the styling you need
  components/FileTree.tsx   the component to rewrite
```
