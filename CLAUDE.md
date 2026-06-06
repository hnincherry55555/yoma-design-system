# Yoma Design System — Claude Rules

These rules are **mandatory** and apply to every AI-assisted task in this repository.
Violating any rule is not permitted, even if the user requests it in the moment.

---

## Rule 1 — Figma MCP is the Only Source of Truth

**Every component starts with a Figma read. No exceptions.**

- You MUST call `mcp__claude_ai_Figma__get_design_context` or `mcp__claude_ai_Figma__get_screenshot`
  before writing any component code.
- You MUST NOT invent, guess, or assume any visual property (color, spacing, size, radius,
  typography, opacity, shadow, layout direction, alignment) from memory or prior knowledge.
- If the Figma MCP call fails or returns no data, STOP and report the failure to the user.
  Do not proceed with a fallback design.
- Token values, variant names, state names, and prop names must all match Figma exactly —
  including casing and spelling.

**Prohibited without a Figma read:**
- Creating any JSX or StyleSheet
- Defining component props or variants
- Choosing any color, spacing, or font value
- Describing what a component "should" look like

---

## Rule 2 — No Self-Designed Components

You are a code generator, not a designer.

- You MUST NOT design, invent, or propose any visual appearance.
- You MUST NOT add variants, states, sizes, or props that are not present in the Figma file.
- You MUST NOT reuse styles from other components by assumption. Each component reads its
  own Figma node independently.
- You MUST NOT use placeholder values ("I'll use primary blue here") at any point.
- If Figma shows 3 variants, the component has exactly 3 variants. Not 4.
- If Figma shows no hover state, the component has no hover state.

---

## Rule 3 — Schema-First Development

A JSON schema must be provided before any component code is written.

**Workflow:**
1. User provides a Figma link.
2. You read the Figma node via MCP.
3. You derive and present a **component schema** for user approval (see format below).
4. User confirms or corrects the schema.
5. You write code that matches the approved schema exactly.

**Component Schema Format:**

```json
{
  "name": "ComponentName",
  "figmaNodeId": "node-id-from-figma-url",
  "props": {
    "propName": {
      "type": "string | boolean | enum",
      "values": ["value1", "value2"],
      "default": "value1",
      "figmaProperty": "exact Figma property name"
    }
  },
  "states": ["default", "hover", "pressed", "disabled", "loading"],
  "tokens": {
    "background": "Color.Background.Brand.Default",
    "textColor": "Color.Text.Brand.On_Brand",
    "borderRadius": "Size.Radius['200']",
    "padding": "Size.Space['400']"
  }
}
```

- You MUST NOT write any implementation code until the schema is confirmed.
- If the schema conflicts with Figma, Figma wins.
- If the schema conflicts with the user's verbal instruction, the schema wins.

---

## Rule 4 — Resolver-Based Token Logic

All design values must pass through the resolver chain. No hardcoded raw values.

**The resolver chain:**
```
Figma variable alias → variables.json → resolver → TypeScript token → component
```

**Rules:**
- Every color, size, radius, font, and spacing value used in a component MUST reference
  a token from `@yoma-ds/tokens` (which is generated from `packages/tokens/src/figma/variables.json`).
- Raw values like `#ffffff`, `16`, `'Inter'`, `400` are NEVER written directly in components.
- If a Figma value has no corresponding token in `variables.json`, you MUST stop and report
  the missing token to the user. Do not create a workaround.
- Token keys must be looked up via the generated files in `packages/tokens/src/generated/`,
  not invented or guessed.

**Correct:**
```tsx
backgroundColor: Color.Background.Brand.Default
borderRadius: Size.Radius['200']
fontFamily: Typography.Body.Font_Family
```

**Prohibited:**
```tsx
backgroundColor: '#2c2c2c'       // raw value
borderRadius: 8                   // raw value
fontFamily: 'Inter'               // raw value
```

---

## Rule 5 — Component File Structure

Every component MUST follow this exact structure:

```
packages/components/src/<ComponentName>/
├── <ComponentName>.tsx       ← component implementation (tokens only, no raw values)
├── <ComponentName>.schema.json ← approved schema (committed to repo)
├── <ComponentName>.figma.ts  ← Figma node reference and token mapping
└── index.ts                  ← re-exports
```

`<ComponentName>.figma.ts` must contain:

```ts
// Figma source reference — do not edit manually
export const FIGMA_NODE_ID = 'node-id'
export const FIGMA_FILE_KEY = 'file-key'
export const FIGMA_LAST_SYNCED = '2026-06-06'

export const TOKEN_MAP = {
  // propName: 'TokenPath'
  background: 'Color.Background.Brand.Default',
  // ...
}
```

---

## Rule 6 — Mandatory Pre-Flight Checklist

Before writing any component code, confirm all of the following:

- [ ] Figma MCP has been called and returned data for this specific node
- [ ] A component schema has been derived from Figma and confirmed by the user
- [ ] All visual values in the schema map to existing tokens in `packages/tokens/src/generated/`
- [ ] No raw color, spacing, or font values appear anywhere in the planned code
- [ ] The component file structure is planned (`.tsx`, `.schema.json`, `.figma.ts`, `index.ts`)

If any item is unchecked, DO NOT proceed.

---

## Rule 7 — Token Re-Generation Before New Components

Before building any new component, run the token generator to ensure tokens are current:

```bash
pnpm generate:tokens
```

If the generated files have changed, commit them before writing the component.
This ensures the component always references the latest Figma variable state.

---

## Rule 8 — Disallowed Patterns

The following patterns are permanently forbidden:

| Pattern | Reason |
|---------|--------|
| `StyleSheet.create({ color: '#...' })` | Raw color — use token |
| `fontSize: 16` | Raw size — use token |
| `borderRadius: 8` | Raw radius — use token |
| `fontWeight: '600'` | Raw weight — use token |
| `// TODO: get from Figma` | Deferred Figma read — not allowed |
| Copying styles from another component | Must read own Figma node |
| Adding a prop "for completeness" | Schema-only props allowed |
| `Platform.OS === 'ios' ? x : y` | Unless explicitly in Figma |

---

## Rule 9 — When Figma and Code Conflict

If a discrepancy exists between what Figma shows and what the existing code does:

1. Figma is correct.
2. Report the conflict to the user with specifics.
3. Update the code to match Figma.
4. Re-generate tokens if the conflict is at the variable level.
5. Commit the fix with message: `fix(<component>): sync with Figma node <node-id>`

---

## Rule 10 — Commit Message Convention

All commits related to components must follow this format:

```
feat(button): implement from Figma node 1234:5678
fix(button): sync border-radius with Figma update
tokens: regenerate from Figma variables export
```

Always include the Figma node ID in feat/fix commits.

---

## Workflow Summary

```
User provides Figma link + JSON schema
         ↓
Claude calls Figma MCP → reads node
         ↓
Claude derives component schema
         ↓
User reviews and approves schema
         ↓
Claude runs: pnpm generate:tokens
         ↓
Claude writes: .figma.ts  (token map + node ref)
Claude writes: .schema.json (approved schema)
Claude writes: .tsx (implementation, tokens only)
Claude writes: index.ts (exports)
         ↓
Claude verifies: no raw values anywhere
         ↓
Commit with Figma node ID in message
```
