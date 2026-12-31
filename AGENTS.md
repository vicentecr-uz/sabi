# Composing Sabi

Start with [the native field](fixtures/submission.html) and [the React adapter](packages/sabi-input/src/react.tsx). The host supplies a labelled input, optional adjacent affixes and its own surrounding chrome. Compose new field layouts outside the element. Keep actual input, editing, focus and form semantics native.

- [Core](packages/sabi-input/src/core.ts) owns enhancement and shared behaviour. [Styles](packages/sabi-input/src/styles.css) owns the internal layout and fades. [Registration](packages/sabi-input/src/register.ts) installs styles and defines the element.
- Add shared behaviour once in core. Expose the same option in React without replacing children or registering before hydration. Keep React out of the native entry.
- Run `bun run check` for types and [server composition](tests/server.spec.ts), then the [browser suite](CONTRIBUTING.md) for focus, scrolling or submission changes. Preserve the unenhanced input.
