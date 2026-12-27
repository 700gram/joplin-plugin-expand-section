# Expand Section — Requirements

## Functional Requirements

### Command registration

- The plugin shall register the `insertExpandCode` command.
- The command shall be available only in Joplin desktop environments.
- The command shall be enabled only when:
  - the Markdown editor pane is visible;
  - the rich-text editor is not visible;
  - exactly one note is selected; and
  - the selected note uses Markdown.
- The plugin shall provide an editor-toolbar button using the `expandCodeButton` identifier.
- The plugin shall provide an Edit-menu item using the `expandCodeMenu` identifier.
- The Edit-menu item shall use `CmdOrCtrl+Alt+E` as its keyboard accelerator.

### Insert expandable section

- Executing the command shall insert an HTML `<details>` block at the editor selection.
- The block shall start expanded when `openByDefault` is enabled and collapsed otherwise.
- The `<summary>` element shall be included when `summaryEnabled` is enabled.
- The summary text shall use the `summaryText` setting and shall be escaped for HTML.
- A blank summary text shall be permitted.
- The selected text shall be used as the body of the expandable section.
- If no text is selected, the command shall create an empty section and position the cursor in the body.
- The body shall be wrapped in Markdown code fences when `codeFenceEnabled` is enabled.
- The opening and closing code fences shall use an appropriate backtick length so they do not conflict with backtick runs in the selected text.
- The minimum code-fence length shall be three backticks.
- The plugin shall preserve surrounding line spacing and add blank lines where required outside the inserted block.
- After insertion, the editor shall receive focus.

### Generated structure

The generated block shall follow this structure:

```html
<details open>
<summary>Summary text</summary>

```text
Selected text
```

</details>
```

- `<details open>` shall be used when sections open by default; otherwise `<details>` shall be used.
- `<summary>` shall be omitted when summary inclusion is disabled.
- Code fences shall be omitted when code-fence inclusion is disabled.

## Settings Requirements

- The plugin shall register the `expandCode` settings section.
- The settings section shall be shown in Joplin desktop settings.
- The settings section shall expose the following public settings:

| Setting | Type | Default | Behavior |
|---|---:|---:|---|
| `openByDefault` | Boolean | `false` | New sections start expanded when enabled. |
| `summaryEnabled` | Boolean | `true` | Include or omit the `<summary>` element. |
| `summaryText` | String | `Add description ` | Text rendered inside the summary. |
| `codeFenceEnabled` | Boolean | `true` | Wrap the body in Markdown code fences. |

## Platform and API Requirements

- The plugin shall use the Joplin plugin API.
- Desktop-only behavior shall be enforced by checking Joplin platform information.
- Editor operations shall use `editor.execCommand`.
- Selection, cursor, current line, line count, and replacement operations shall be performed through the editor command API.
- Settings shall be retrieved through `joplin.settings.value`.

## User Experience Requirements

- The plugin shall identify itself in settings as `Expand Section`.
- The plugin shall use `fas fa-chevron-right` for the settings section, command, and toolbar icon.
- The plugin shall not affect the editor on unsupported Joplin platforms.
- HTML special characters in summary text shall be rendered safely as HTML entities.

## Build and Packaging Requirements

- The plugin shall be implemented in TypeScript using `src/index.ts` as the entry point.
- The plugin shall include Joplin plugin metadata in `src/manifest.json`.
- The plugin shall produce a distributable JPL archive and publish metadata under `publish/`.
- The plugin shall remain compatible with Joplin app version `3.7` or later.
