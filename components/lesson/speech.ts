"use client";

/**
 * Voz do navegador. Nada é baixado nem gravado: o áudio sai da voz do
 * sistema, e o microfone devolve texto que só fica na memória da página.
 */

type RecognitionResult = { 0: { transcript: string }; isFinal: boolean };

type RecognitionEvent = {
  results: { length: number; [index: number]: RecognitionResult };
};

type RecognitionErrorEvent = { error: string };

type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
};

type RecognitionConstructor = new () => Recognition;

function recognitionConstructor(): RecognitionConstructor | null {
  if (typeof window === "undefined") return null;

  const scope = window as unknown as {
    SpeechRecognition?: RecognitionConstructor;
    webkitSpeechRecognition?: RecognitionConstructor;
  };

  return scope.SpeechRecognition ?? scope.webkitSpeechRecognition ?? null;
}

export function canListen() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/** O microfone depende do navegador transcrever a fala sozinho. */
export function canSpeak() {
  return recognitionConstructor() !== null;
}

let cachedVoice: SpeechSynthesisVoice | null = null;

/** Muda a cada reprodução nova: uma fala de diálogo antiga perde a vez. */
let playToken = 0;

/**
 * No Chrome as vozes só aparecem depois da primeira leitura (ou quando o
 * sistema avisa). Aqui pedimos a lista cedo e de novo quando ela chega.
 */
export function warmUpVoices() {
  if (!canListen()) return;

  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = null;
    window.speechSynthesis.getVoices();
  };
}

/** A primeira voz inglesa do sistema; se não houver, o sistema escolhe. */
function englishVoice() {
  if (cachedVoice) return cachedVoice;

  const voices = window.speechSynthesis.getVoices();
  const found =
    voices.find((voice) => /^en[-_]US/i.test(voice.lang)) ??
    voices.find((voice) => /^en[-_]GB/i.test(voice.lang)) ??
    voices.find((voice) => /^en/i.test(voice.lang)) ??
    null;

  if (found) cachedVoice = found;
  return found;
}

export function stopSpeaking() {
  playToken += 1;
  if (canListen()) window.speechSynthesis.cancel();
}

/** Lê o texto em inglês. Devolve false quando o navegador não fala. */
export function speak(
  text: string,
  options: { rate?: number; onEnd?: () => void } = {},
) {
  if (!canListen() || !text.trim()) return false;

  stopSpeaking();

  const utterance = new SpeechSynthesisUtterance(text);
  const voice = englishVoice();
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang ?? "en-US";
  utterance.rate = options.rate ?? 0.85;
  utterance.onend = () => options.onEnd?.();
  utterance.onerror = () => options.onEnd?.();

  window.speechSynthesis.speak(utterance);

  // No Chrome a fila pode começar parada depois de um cancel().
  if (window.speechSynthesis.paused) window.speechSynthesis.resume();

  return true;
}

export type DialogueTurn = {
  speaker?: string;
  text: string;
};

export type DialogueHandlers = {
  /** Qual fala está tocando agora (índice em `turns`). */
  onTurn?: (index: number) => void;
  onEnd?: () => void;
};

/**
 * Toca um diálogo inteiro, uma fala depois da outra. Cada pessoa recebe um
 * tom de voz um pouco diferente (pitch alternado) para o ouvinte saber quem
 * está falando. Devolve a função que para, ou null quando o navegador não fala.
 */
export function speakDialogue(
  turns: DialogueTurn[],
  handlers: DialogueHandlers = {},
) {
  if (!canListen() || turns.length === 0) return null;

  stopSpeaking();
  const token = playToken;
  let index = 0;

  function next() {
    if (token !== playToken) return;

    if (index >= turns.length) {
      handlers.onEnd?.();
      return;
    }

    const current = index;
    handlers.onTurn?.(current);

    const utterance = new SpeechSynthesisUtterance(turns[current].text);
    const voice = englishVoice();
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang ?? "en-US";
    utterance.rate = 0.82;
    // Duas vozes alternadas: uma pessoa um pouco mais grave, outra mais aguda.
    utterance.pitch = current % 2 === 0 ? 0.92 : 1.08;

    utterance.onend = () => {
      if (token !== playToken) return;
      index += 1;
      window.setTimeout(next, 280);
    };
    utterance.onerror = () => {
      if (token !== playToken) return;
      index += 1;
      window.setTimeout(next, 100);
    };

    window.speechSynthesis.speak(utterance);
    if (window.speechSynthesis.paused) window.speechSynthesis.resume();
  }

  next();

  return () => {
    if (token === playToken) stopSpeaking();
  };
}

export type ListenProblem = {
  code: string;
  message: string;
  /** Microfone bloqueado não volta só tentando de novo. */
  blocked: boolean;
};

export type ListenHandlers = {
  onTranscript: (text: string, final: boolean) => void;
  onProblem: (problem: ListenProblem) => void;
  onEnd?: () => void;
};

function problemFor(code: string): ListenProblem {
  if (code === "not-allowed" || code === "service-not-allowed") {
    return {
      code,
      message: "o navegador não liberou o microfone deste site",
      blocked: true,
    };
  }
  if (code === "audio-capture") {
    return {
      code,
      message: "não achei um microfone neste aparelho",
      blocked: true,
    };
  }
  if (code === "no-speech") {
    return {
      code,
      message: "não ouvi nada — chegue mais perto e fale de novo",
      blocked: false,
    };
  }
  if (code === "network") {
    return {
      code,
      message: "a transcrição precisa de internet",
      blocked: false,
    };
  }
  if (code === "aborted") {
    return { code, message: "o microfone parou", blocked: false };
  }
  return {
    code,
    message: "o microfone parou no meio — tente de novo",
    blocked: false,
  };
}

/**
 * Começa a ouvir uma vez. Devolve a função que para, ou null quando o
 * navegador não transcreve fala.
 */
export function startListening(handlers: ListenHandlers) {
  const Constructor = recognitionConstructor();
  if (!Constructor) return null;

  const recognition = new Constructor();
  recognition.lang = "en-US";
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    let text = "";
    for (let index = 0; index < event.results.length; index += 1) {
      text += event.results[index][0].transcript;
    }
    const last = event.results[event.results.length - 1];
    handlers.onTranscript(text.trim(), Boolean(last?.isFinal));
  };

  recognition.onerror = (event) => handlers.onProblem(problemFor(event.error));
  recognition.onend = () => handlers.onEnd?.();

  try {
    recognition.start();
  } catch {
    return null;
  }

  return () => {
    recognition.onresult = null;
    recognition.onerror = null;
    recognition.onend = null;
    try {
      recognition.stop();
    } catch {
      // já estava parado
    }
  };
}
