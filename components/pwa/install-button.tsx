"use client";

import { useEffect, useState } from "react";

type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

/**
 * Botão de instalar o app. O navegador só libera o convite depois de usar o
 * site uma vez; quando ele não aparece, mostramos o caminho no menu.
 */
export function InstallButton() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [installed, setInstalled] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    setInstalled(standalone);

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
    };
    const onInstalled = () => {
      setInstalled(true);
      setPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed) {
    return (
      <p className="text-sm leading-relaxed text-muted">
        Instalado. Abra pelo ícone da tela inicial — ele abre sem a barra do
        navegador e funciona offline.
      </p>
    );
  }

  if (!prompt || dismissed) {
    return (
      <p className="text-sm leading-relaxed text-muted">
        No celular, abra o menu do navegador e escolha{" "}
        <span className="font-medium text-ink">Adicionar à tela de início</span>{" "}
        (no iPhone: Compartilhar → Adicionar à Tela de Início). O app abre em
        tela cheia, sem instalar nada pela loja.
      </p>
    );
  }

  return (
    <button
      type="button"
      className="btn-solid px-5 py-2.5 text-[0.85rem]"
      onClick={async () => {
        await prompt.prompt();
        const choice = await prompt.userChoice;
        if (choice.outcome === "dismissed") setDismissed(true);
        setPrompt(null);
      }}
    >
      Instalar no aparelho
    </button>
  );
}
