import { buildTerminalColor } from "../vscode/src/terminal";
import type { BaseColor, TokenColor, UIColor } from "../vscode/src/type";
import { parseColor, getSchemeTextColor } from "../vscode/src/util";
import { buildUI, buildSyntax } from "./utils";
import tinycolor from "tinycolor2";

export function buildTheme(base: BaseColor, token: TokenColor, ui: UIColor, isDark: boolean) {
  const ansi = buildTerminalColor(base, isDark, (type, isBright) =>
    isBright ? `bright_${type}` : type,
  );
  const predictive = parseColor(ui.foreground, 0.5);

  return {
    ...buildUI({
      background: {
        DEFAULT: ui.background,
      },
      text: {
        DEFAULT: ui.foreground,
        accent: ui.secondary,
        muted: parseColor(ui.foreground, 0.9),
        disabled: token.comment,
        placeholder: token.comment,
      },
      icon: {
        DEFAULT: ui.foreground,
        accent: ui.secondary,
        muted: parseColor(ui.foreground, 0.7),
        placeholder: parseColor(ui.foreground, 0.7),
        disabled: parseColor(ui.foreground, 0.5),
      },
      hint: {
        DEFAULT: token.comment, // Seems git blame only
        background: parseColor(ui.inlineHintBackground, 0.9),
        border: parseColor(token.comment, 0.3),
      },
      elevated_surface: {
        background: ui.background,
      },
      surface: {
        background: ui.background,
      },
      title_bar: {
        background: ui.background,
        inactive_background: ui.background,
      },
      tab_bar: {
        background: ui.background,
      },
      editor: {
        foreground: ui.foreground,
        background: ui.backgroundEditor,
        gutter: {
          background: ui.background,
        },
        document_highlight: {
          // highlight occurences of selection
          bracket_background: parseColor(ui.selection, 0.4),
          read_background: parseColor(ui.primary, 0.15),
          write_background: parseColor(ui.selection, 0.25),
        },
        active_line: {
          background: parseColor(ui.selection, 0.25),
        },
        active_line_number: getSchemeTextColor(ui.background),
        line_number: parseColor(base.gray, 0.7),
        hover_line_number: ui.foreground,
        invisible: parseColor(ui.foreground, 0.25),
        wrap_guide: parseColor(ui.foreground, 0.05),
        active_wrap_guide: parseColor(ui.foreground, 0.1),
        subheader: {
          background: ui.backgroundEditorAlt,
        },
        highlighted_line: {
          background: parseColor(ui.selection, 0.5),
        },
      },
      status_bar: {
        background: ui.background,
      },
      toolbar: {
        background: parseColor(ui.backgroundEditorAlt, 0.5),
      },
      element: {
        background: ui.backgroundEditorAlt,
        disabled: ui.backgroundEditorAlt,
        hover: parseColor(ui.listItem, 0.6),
        active: parseColor(ui.listItem, 0.8),
        selected: ui.listItem,
      },
      ghost_element: {
        background: "#00000000",
        disabled: ui.backgroundEditorAlt,
        hover: parseColor(ui.listItem, 0.4),
        active: parseColor(ui.listItem, 0.6),
        selected: ui.listItem,
      },
      drop_target: {
        background: parseColor(ui.secondary, 0.25),
      },
      terminal: {
        background: ui.backgroundEditor,
        foreground: ui.foreground,
        bright_foreground: tinycolor.mix(ui.foreground, isDark ? "#ffffff" : "#000000", 15).toHexString(),
        dim_foreground: tinycolor.mix(ui.foreground, ui.backgroundEditor, 35).toHexString(),
        ansi: {
          ...ansi,
          ...Object.fromEntries(
            Object.entries(ansi)
              .filter(([name]) => !name.startsWith("bright_"))
              .map(([name, color]) => [
                `dim_${name}`,
                tinycolor.mix(color, ui.backgroundEditor, 35).toHexString(),
              ]),
          ),
        },
      },
      created: {
        DEFAULT: token.diff.inserted,
        background: parseColor(token.diff.inserted, 0.1),
        border: parseColor(token.diff.inserted, 0.3),
      },
      deleted: {
        DEFAULT: token.diff.deleted,
        background: parseColor(token.diff.deleted, 0.1),
        border: parseColor(token.diff.deleted, 0.3),
      },
      modified: {
        DEFAULT: token.diff.changed,
        background: parseColor(token.diff.changed, 0.1),
        border: parseColor(token.diff.changed, 0.3),
      },
      conflict: {
        DEFAULT: base.purple,
        background: parseColor(base.purple, 0.1),
        border: parseColor(base.purple, 0.3),
      },
      renamed: {
        DEFAULT: base.cyan,
        background: parseColor(base.cyan, 0.1),
        border: parseColor(base.cyan, 0.3),
      },
      ignored: {
        DEFAULT: base.gray,
        background: parseColor(base.gray, 0.1),
        border: parseColor(base.gray, 0.3),
      },
      predictive: {
        DEFAULT: predictive,
        background: parseColor(ui.foreground, 0.1),
        border: parseColor(ui.foreground, 0.3),
      },
      version_control: {
        added: token.diff.inserted,
        deleted: token.diff.deleted,
        modified: token.diff.changed,
        renamed: base.cyan,
        conflict: base.purple,
        word_added: parseColor(token.diff.inserted, 0.25),
        word_deleted: parseColor(token.diff.deleted, 0.35),
        conflict_marker: {
          ours: parseColor(base.green, 0.1),
          theirs: parseColor(base.blue, 0.1),
        },
      },
      border: {
        DEFAULT: ui.borderNormal,
        focused: parseColor(ui.borderActive, 0.8),
        selected: ui.borderActive,
        variant: ui.borderNormal,
        disabled: parseColor(ui.borderNormal, 0.5),
        transparent: "#00000000",
      },
      panel: {
        background: ui.background,
        focused_border: null,
      },
      pane: {
        focused_border: null,
      },
      link_text: {
        // Cmd/Ctrl + click link text color
        // INCLUDE `Go to Definition` links
        hover: token.string.normal,
      },
      scrollbar: {
        thumb: {
          background: parseColor(ui.scrollbar, isDark ? 0.5 : 0.3),
          hover_background: parseColor(ui.scrollbar, isDark ? 0.8 : 0.6),
          border: ui.borderNormal,
        },
        track: {
          background: "#00000000",
          border: ui.borderNormal,
        },
      },
      hidden: {
        DEFAULT: token.comment,
        background: ui.backgroundEditorAlt,
        border: parseColor(token.comment, 0.3),
      },
      success: {
        DEFAULT: base.green,
        background: parseColor(base.green, 0.3),
        border: parseColor(base.green, 0.3),
      },
      info: {
        DEFAULT: base.blue,
        background: parseColor(base.blue, 0.3),
        border: parseColor(base.blue, 0.3),
      },
      error: {
        DEFAULT: base.red,
        background: parseColor(base.red, 0.3),
        border: parseColor(base.red, 0.3),
      },
      warning: {
        DEFAULT: base.yellow,
        background: parseColor(base.yellow, 0.3),
        border: parseColor(base.yellow, 0.3),
      },
      tab: {
        active_background: parseColor(ui.listItem, 0.5),
        inactive_background: ui.background,
      },
      unreachable: {
        DEFAULT: base.gray,
        background: parseColor(base.gray, 0.1),
        border: parseColor(base.gray, 0.3),
      },
      search: {
        match_background: parseColor(ui.secondary, 0.25),
        active_match_background: parseColor(ui.secondary, isDark ? 0.4 : 0.5),
      },
      // All cursors must be setup, because Zed may internally depends on them!
      // Like the cursor when drag-and-drop the selection is using the 8th config 😅
      players: [
        ui.cursor,
        base.greenLight,
        base.sky,
        base.pink,
        base.orange,
        base.red,
        ui.borderActive,
        base.cyan,
      ].map((c) => ({
        cursor: c,
        background: ui.backgroundEditor,
        selection: ui.selection,
      })),
    }),
    syntax: buildSyntax({
      attribute: token.property.normal,
      boolean: {
        color: token.boolean,
        fontStyle: "italic",
      },
      comment: token.comment,
      "comment.doc": token.comment,
      "diff.plus": token.diff.inserted,
      "diff.minus": token.diff.deleted,
      constant: token.constant,
      constructor: token.class.normal,
      embedded: token.constant,
      emphasis: {
        color: token.markdown.italic,
        fontStyle: "italic",
      },
      "emphasis.strong": {
        color: token.markdown.bold,
        fontWeight: 700,
      },
      enum: token.enum.normal,
      function: token.function,
      hint: ui.inlineHint, // Inlay hint color
      keyword: {
        color: token.keyword.normal,
        fontStyle: "italic",
      },
      label: token.function,
      link_text: token.string.normal,
      link_uri: token.link,
      namespace: token.namespace,
      number: token.number,
      operator: token.operator,
      primary: token.builtin,
      predictive: {
        color: predictive,
        fontStyle: "italic",
      },
      preproc: token.keyword.normal,
      property: token.property.normal,
      punctuation: token.punctuation,
      "punctuation.bracket": token.punctuation,
      "punctuation.list_marker": token.punctuation,
      "punctuation.delimiter": token.punctuation,
      "punctuation.special": token.punctuation,
      "punctuation.markup": token.markdown.title,
      string: token.string.normal,
      "string.escape": token.regex,
      "string.regex": token.regex,
      "string.special": token.string.template,
      "string.special.symbol": token.string.template,
      selector: token.property.normal,
      "selector.pseudo": token.css.pseudo,
      tag: token.htmlTag,
      "text.literal": token.markdown.code,
      type: {
        color: token.type.normal,
        fontWeight: 700,
      },
      title: token.markdown.title,
      variable: parseColor(token.variable.local, 0.9),
      "variable.special": token.variable.defaultLib,
      "variable.parameter": token.parameter,
      variant: token.keyword.alt,
    }),
  };
}
