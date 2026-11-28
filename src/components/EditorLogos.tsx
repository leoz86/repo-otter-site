import { editorIcon } from "../assets/editors";

const EDITORS = [
  { id: "vscode", name: "VS Code" },
  { id: "cursor", name: "Cursor" },
  { id: "zed", name: "Zed" },
  { id: "idea", name: "IntelliJ IDEA" },
  { id: "webstorm", name: "WebStorm" },
  { id: "pycharm", name: "PyCharm" },
  { id: "goland", name: "GoLand" },
  { id: "rubymine", name: "RubyMine" },
  { id: "studio", name: "Android Studio" },
  { id: "xcode", name: "Xcode" },
  { id: "sublime", name: "Sublime Text" },
];

/** EditorLogos shows the logos of the editors the app can open a project with. */
export function EditorLogos() {
  return (
    <ul className="mt-8 flex flex-wrap gap-2">
      {EDITORS.map((editor) => {
        const icon = editorIcon(editor.id);
        return (
          <li
            key={editor.id}
            title={editor.name}
            className="flex items-center gap-2 rounded-lg border border-line bg-panel px-2.5 py-1.5"
          >
            {icon.type === "picture" ? (
              <img src={icon.src} alt="" className="h-4 w-4 object-contain" />
            ) : (
              <svg
                viewBox={icon.logo.viewBox}
                fill="currentColor"
                aria-hidden
                className="h-4 w-4 text-ink"
              >
                <path d={icon.logo.d} />
              </svg>
            )}
            <span className="text-[12px] text-muted">{editor.name}</span>
          </li>
        );
      })}
    </ul>
  );
}
