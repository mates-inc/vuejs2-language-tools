import * as vscode from "vscode";

const popVersion = "1.0.0-alpha";

let panel: vscode.WebviewPanel | undefined;

export function activate(context: vscode.ExtensionContext) {
  if (
    context.globalState.get<boolean>("vue.showUpdates", true) &&
    context.globalState.get("vue.welcome") !== popVersion
  ) {
    context.globalState.update("vue.welcome", popVersion);
    execute(context);
  }
}

export function execute(context: vscode.ExtensionContext) {
  if (panel) {
    panel.reveal(vscode.ViewColumn.One);
    return;
  }
  const { displayName } = context.extension.packageJSON;
  panel = vscode.window.createWebviewPanel(
    "vue.welcome",
    `About ${displayName}`,
    vscode.ViewColumn.One,
    { enableScripts: true },
  );
  panel.webview.html = getWelcomeHtml(context);
  panel.webview.onDidReceiveMessage((message) => {
    switch (message.command) {
      case "toggleShowUpdates":
        context.globalState.update("vue.showUpdates", message.value);
        break;
      case "openUrl":
        vscode.env.openExternal(vscode.Uri.parse(message.url));
        break;
    }
  });
  panel.onDidDispose(() => (panel = undefined));
}

function getWelcomeHtml(context: vscode.ExtensionContext) {
  const { version, displayName } = context.extension.packageJSON;
  return /* HTML */ `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${displayName}</title>
        <script>
          const vscode = acquireVsCodeApi();
          function toggleShowUpdates(value) {
            vscode.postMessage({ command: "toggleShowUpdates", value });
          }
          function openUrl(url) {
            vscode.postMessage({ command: "openUrl", url });
          }
        </script>
        <style>
          body {
            font-family:
              -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
            line-height: 1.6;
            max-width: 920px;
            margin: 0 auto;
            padding: 2rem;
            color: var(--vscode-foreground);
            background: var(--vscode-editor-background);
          }

          h1,
          h2 {
            color: var(--vscode-textPreformat-foreground);
          }

          h1 {
            margin-bottom: 0.5rem;
          }

          .subtitle {
            color: var(--vscode-descriptionForeground);
            margin-top: 0;
          }

          .card {
            background: var(--vscode-sideBar-background);
            border: 1px solid var(--vscode-panel-border);
            border-radius: 12px;
            padding: 1.25rem 1.5rem;
            margin: 1rem 0;
          }

          .notice {
            border-left: 4px solid var(--vscode-editorWarning-foreground);
          }

          code,
          pre {
            font-family: var(
              --vscode-editor-font-family,
              ui-monospace,
              monospace
            );
          }

          pre {
            background: var(--vscode-textCodeBlock-background);
            border-radius: 10px;
            padding: 1rem;
            overflow: auto;
          }

          a {
            color: var(--vscode-textLink-foreground);
            text-decoration: none;
          }

          a:hover {
            text-decoration: underline;
          }

          ul {
            padding-left: 1.25rem;
          }

          .actions {
            display: flex;
            flex-wrap: wrap;
            gap: 1rem;
            margin-top: 1rem;
          }

          .action {
            display: inline-block;
            padding: 0.7rem 1rem;
            border-radius: 999px;
            background: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
          }

          .action.secondary {
            background: var(--vscode-button-secondaryBackground);
            color: var(--vscode-button-secondaryForeground);
          }
        </style>
      </head>
      <body>
        <h1>${displayName} <small>${version}</small></h1>
        <p class="subtitle">
          Internal fork for lightly maintaining legacy Vue 2 projects at
          @mates-inc.
        </p>

        <div class="card notice">
          <h2>Support Boundary</h2>
          <ul>
            <li>
              For normal Vue development, use the official
              <code>vuejs/language-tools</code> extension and tooling.
            </li>
            <li>Vue 2 is already EOL.</li>
            <li>
              Continuing to maintain EOL tooling is a form of ecosystem
              pollution and not something we celebrate.
            </li>
            <li>
              This fork exists only because @mates-inc still has salted-away
              internal Vue 2 projects that occasionally need maintenance.
            </li>
            <li>This extension is not published to the VS Code Marketplace.</li>
          </ul>
        </div>

        <div class="card">
          <h2>Install From This Repository</h2>
          <pre><code>vp install
						vp run build:vsix
						code --install-extension ./dist/vue2-language-tools.vsix --force</code></pre>
          <p>
            Disable or uninstall the official Vue extension before using this
            one in a Vue 2 workspace.
          </p>
          <pre><code>code --uninstall-extension Vue.volar</code></pre>
        </div>

        <div class="card">
          <h2>Recommended tsconfig</h2>
          <pre><code>{
						  "vueCompilerOptions": {
						    "target": 2.7
						  }
						}</code></pre>
          <p>
            Use <code>"target": 2</code> for Vue 2.0 - 2.6 projects. Explicit
            targets are safer than <code>"auto"</code> in legacy environments.
          </p>
        </div>

        <div class="card">
          <h2>Resources</h2>
          <p>
            Thanks to everyone maintaining <code>vuejs/language-tools</code>
            and the surrounding ecosystem. This fork only exists as a narrow
            internal stopgap for legacy projects.
          </p>
          <div class="actions">
            <a
              class="action"
              href="#"
              onclick="
								openUrl('https://github.com/mates-inc/vuejs2-language-tools');
								return false;
							"
              >Repository</a
            >
            <a
              class="action secondary"
              href="#"
              onclick="
								openUrl('https://github.com/mates-inc/vuejs2-language-tools/blob/master/README.md');
								return false;
							"
              >README</a
            >
            <a
              class="action secondary"
              href="#"
              onclick="
								openUrl('https://github.com/vuejs/language-tools');
								return false;
							"
              >Upstream</a
            >
          </div>
        </div>

        <div style="margin-top: 1.5rem">
          <label>
            <input
              type="checkbox"
              onchange="toggleShowUpdates(this.checked)"
              ${context.globalState.get<boolean>("vue.showUpdates", true)
                ? "checked"
                : ""}
            />
            <span>Show this page on update</span>
          </label>
        </div>
      </body>
    </html>
  `;
}
