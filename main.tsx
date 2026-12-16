import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import App from "./App.tsx";
import { ErrorBoundary } from "./components/ErrorBoundary.tsx";
import { LanguageProvider } from "./contexts/LanguageContext.tsx";
import { autoEnsureOfflinePack } from "./utils/offlinePack.ts";
import "./index.css";

const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() {
    window.dispatchEvent(new CustomEvent("deuta-sw-need-refresh"));
  },
  onOfflineReady() {
    window.dispatchEvent(new CustomEvent("deuta-sw-offline-ready"));
    void autoEnsureOfflinePack();
  },
});

window.addEventListener("deuta-sw-apply-update", () => {
  void updateSW(true);
});

// Download all static artwork & prepare offline stores automatically on first launch
void autoEnsureOfflinePack();

createRoot(document.getElementById("root")!).render(
  <ErrorBoundary>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </ErrorBoundary>
);
