"use client";

import { useEffect, useRef, useState } from "react";

const EMBED_PATH = "/flodesk-consultation-form.html";
const SUCCESS_REDIRECT = "/thanks";
const SUCCESS_DELAY_MS = 1500;

type FlodeskConfig = {
  onSuccess?: {
    mode?: string;
    message?: string;
    redirectUrl?: string;
  };
  [key: string]: unknown;
};

function preserveFlodeskAndDelayRedirect(host: HTMLElement) {
  const configElement = host.querySelector<HTMLElement>("[data-ff-el='config'][data-ff-config]");
  if (!configElement?.dataset.ffConfig) return;

  try {
    const config = JSON.parse(window.atob(configElement.dataset.ffConfig)) as FlodeskConfig;
    if (config.onSuccess) {
      config.onSuccess.mode = "message";
      configElement.dataset.ffConfig = window.btoa(JSON.stringify(config));
    }
  } catch {
    // If Flodesk changes its config format, leave the native config untouched.
  }
}

export function FlodeskEmbed() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || host.dataset.flodeskLoaded === "true") return;

    const abortController = new AbortController();
    let redirectTimer: number | undefined;
    let successObserver: MutationObserver | undefined;

    const mountEmbed = async () => {
      try {
        const response = await fetch(EMBED_PATH, { signal: abortController.signal });
        if (!response.ok) throw new Error("Unable to load Flodesk form");

        const exactEmbedHtml = await response.text();
        const template = document.createElement("template");
        template.innerHTML = exactEmbedHtml;

        const embedScripts = Array.from(template.content.querySelectorAll("script")).map(
          (script) => script.textContent ?? "",
        );
        template.content.querySelectorAll("script").forEach((script) => script.remove());

        host.replaceChildren(template.content.cloneNode(true));
        host.dataset.flodeskLoaded = "true";

        preserveFlodeskAndDelayRedirect(host);

        const flodeskRoot = host.querySelector<HTMLElement>("[data-ff-el='root']");
        if (flodeskRoot) {
          successObserver = new MutationObserver(() => {
            if (flodeskRoot.dataset.ffStage !== "success" || redirectTimer) return;
            redirectTimer = window.setTimeout(() => {
              window.location.assign(SUCCESS_REDIRECT);
            }, SUCCESS_DELAY_MS);
          });
          successObserver.observe(flodeskRoot, { attributes: true, attributeFilter: ["data-ff-stage"] });
        }

        embedScripts.forEach((scriptText) => {
          const executableScript = document.createElement("script");
          executableScript.textContent = scriptText;
          host.appendChild(executableScript);
        });
      } catch (error) {
        if ((error as Error).name !== "AbortError") setLoadError(true);
      }
    };

    void mountEmbed();

    return () => {
      abortController.abort();
      successObserver?.disconnect();
      if (redirectTimer) window.clearTimeout(redirectTimer);
    };
  }, []);

  return (
    <div className="flodesk-shell mt-7">
      <div ref={hostRef} aria-live="polite" />
      {loadError && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          The consultation form could not load. Please refresh the page and try again.
        </p>
      )}
    </div>
  );
}
