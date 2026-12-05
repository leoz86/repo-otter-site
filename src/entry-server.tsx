import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { I18nProvider } from "./i18n";
import { ThemeProvider } from "./lib/theme";
import { ToastProvider } from "./lib/toast";
import { ReleaseProvider } from "./lib/release";

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <ThemeProvider>
          <I18nProvider>
            <ReleaseProvider>
              <ToastProvider>
                <App />
              </ToastProvider>
            </ReleaseProvider>
          </I18nProvider>
        </ThemeProvider>
      </StaticRouter>
    </StrictMode>,
  );
}
