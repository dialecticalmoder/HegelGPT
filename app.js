import { QUOTES } from './quotes.js';
import { EMBEDDING_DIM, QUOTE_VECTORS } from './vectors.js';

const form = document.getElementById('consult-form');
const input = document.getElementById('situation');
const consultButton = document.getElementById('consult-button');
const randomButton = document.getElementById('random-button');
const statusEl = document.getElementById('status');
const resultEl = document.getElementById('result');
const quoteTextEl = document.getElementById('quote-text');
const quoteWorkEl = document.getElementById('quote-work');
const visitCountEl = document.getElementById('visit-count');

const MODEL_ID = 'Xenova/all-MiniLM-L6-v2';
const VISIT_KEY = 'hegelgpt.visits';

/* ---------------------------------------------------------------- counter */

(function showVisitCount() {
  let count = 1;
  try {
    const previous = Number.parseInt(window.localStorage.getItem(VISIT_KEY) || '0', 10);
    count = Number.isFinite(previous) && previous > 0 ? previous + 1 : 1;
    window.localStorage.setItem(VISIT_KEY, String(count));
  } catch (error) {
    // Storage can be blocked; the page still works, the counter just stays at 1.
  }
  visitCountEl.textContent = String(count).padStart(6, '0');
})();

/* ------------------------------------------------------------- message UI */

function setStatus(text, kind = '') {
  statusEl.textContent = text;
  statusEl.className = kind ? `status ${kind}` : 'status';
}

let requestSeq = 0;
let progressRequestSeq = -1;
let busy = false;

function setBusy(value) {
  busy = value;
  consultButton.disabled = value;
  consultButton.textContent = value ? 'Consulting\u2026' : 'Consult';
}

function showQuote(quote) {
  quoteTextEl.textContent = quote.text;
  quoteWorkEl.textContent = quote.work;
  resultEl.hidden = false;
}

/* ------------------------------------------------------------- quote data */

let decodedVectors = null;

function getVectors() {
  if (decodedVectors) return decodedVectors;

  const map = new Map();
  for (const quote of QUOTES) {
    const encoded = QUOTE_VECTORS[quote.id];
    if (typeof encoded !== 'string') {
      throw new Error(`Missing vector for ${quote.id}`);
    }

    const binary = window.atob(encoded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    if (bytes.length !== EMBEDDING_DIM) {
      throw new Error(`Unexpected vector size for ${quote.id}`);
    }

    const signed = new Int8Array(bytes.buffer);
    const vector = new Float32Array(EMBEDDING_DIM);
    for (let i = 0; i < EMBEDDING_DIM; i += 1) {
      vector[i] = signed[i] / 127;
    }
    map.set(quote.id, vector);
  }

  decodedVectors = map;
  return decodedVectors;
}

/* ---------------------------------------------------------- local model */

let extractorPromise = null;
let modelUnavailable = false;
let modelPercent = 0;

function handleProgress(event) {
  if (
    requestSeq !== progressRequestSeq ||
    modelPercent >= 99 ||
    !event ||
    event.status !== 'progress' ||
    typeof event.file !== 'string' ||
    !event.file.endsWith('model_quantized.onnx') ||
    !event.total
  ) {
    return;
  }

  const percent = Math.min(99, Math.round((event.loaded / event.total) * 100));
  if (percent > modelPercent) {
    modelPercent = percent;
    setStatus(`Loading the local language model\u2026 ${percent}%`);
  }
}

function loadExtractor() {
  if (!extractorPromise) {
    extractorPromise = (async () => {
      const { env, pipeline } = await import('./vendor/transformers.min.js');

      // Everything is served from this repository. No model requests leave this site.
      env.allowRemoteModels = false;
      env.allowLocalModels = true;
      env.localModelPath = new URL('./vendor/models/', import.meta.url).href;
      env.useBrowserCache = true;
      env.backends.onnx.wasm.wasmPaths = {
        mjs: new URL('./vendor/ort-wasm-simd-threaded.jsep.mjs', import.meta.url).href,
        wasm: new URL('./vendor/ort-wasm-simd-threaded.jsep.wasm', import.meta.url).href
      };
      env.backends.onnx.wasm.numThreads = 1;

      return pipeline('feature-extraction', MODEL_ID, {
        dtype: 'q8',
        progress_callback: handleProgress
      });
    })().catch((error) => {
      extractorPromise = null;
      throw error;
    });
  }
  return extractorPromise;
}

function findBestSemantic(queryVector) {
  if (queryVector.length !== EMBEDDING_DIM) {
    throw new Error('The model returned an unexpected vector size.');
  }

  const vectors = getVectors();
  let best = null;
  let bestScore = -Infinity;

  for (const quote of QUOTES) {
    const vector = vectors.get(quote.id);
    let score = 0;
    for (let i = 0; i < EMBEDDING_DIM; i += 1) {
      score += queryVector[i] * vector[i];
    }
    if (score > bestScore) {
      bestScore = score;
      best = quote;
    }
  }

  return best;
}

/* ------------------------------------------------- keyword fallback path */

let lexicalIndex = null;

const STOP_WORDS = new Set(
  ('a about above after again against all am an and any are as at be because been before being below ' +
    'between both but by can could did do does doing down during each few for from further had has ' +
    'have having he her here hers herself him himself his how i if in into is it its itself just me ' +
    'more most my myself no nor not now of off on once only or other our ours ourselves out over own ' +
    'same she should so some such than that the their theirs them themselves then there these they ' +
    'this those through to too under until up very was we were what when where which while who whom ' +
    'why will with would you your yours yourself yourselves').split(' ')
);

function stem(word) {
  if (word.length > 4 && word.endsWith('ies')) return `${word.slice(0, -3)}y`;
  if (word.length > 5 && word.endsWith('ing')) return word.slice(0, -3);
  if (word.length > 4 && word.endsWith('ed')) return word.slice(0, -2);
  if (word.length > 4 && word.endsWith('es')) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith('s')) return word.slice(0, -1);
  return word;
}

function tokenize(text) {
  const words = text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .match(/[a-z]+/g) || [];
  return words.filter((word) => word.length > 2 && !STOP_WORDS.has(word)).map(stem);
}

function getLexicalIndex() {
  if (lexicalIndex) return lexicalIndex;

  const documents = QUOTES.map((quote) => {
    const counts = new Map();
    const tokens = tokenize(`${quote.text} ${quote.match}`);
    for (const token of tokens) {
      counts.set(token, (counts.get(token) || 0) + 1);
    }
    return { quote, counts, length: Math.max(tokens.length, 1) };
  });

  const documentFrequency = new Map();
  for (const document of documents) {
    for (const token of document.counts.keys()) {
      documentFrequency.set(token, (documentFrequency.get(token) || 0) + 1);
    }
  }

  lexicalIndex = { documents, documentFrequency };
  return lexicalIndex;
}

function findBestLexical(query) {
  const { documents, documentFrequency } = getLexicalIndex();
  const queryTokens = [...new Set(tokenize(query))];
  const total = documents.length;

  let best = null;
  let bestScore = 0;

  for (const document of documents) {
    let score = 0;
    for (const token of queryTokens) {
      const frequency = document.counts.get(token) || 0;
      if (!frequency) continue;
      const df = documentFrequency.get(token) || 0;
      const idf = Math.log((total + 1) / (df + 0.5)) + 1;
      score += (1 + Math.log(frequency)) * idf;
    }
    score /= Math.sqrt(document.length);
    if (score > bestScore) {
      bestScore = score;
      best = document.quote;
    }
  }

  if (best) return best;

  // Last resort: a stable pick derived from the input so every input gets an answer.
  let hash = 0;
  for (let i = 0; i < query.length; i += 1) {
    hash = (hash * 31 + query.charCodeAt(i)) >>> 0;
  }
  return QUOTES[hash % QUOTES.length];
}

/* ------------------------------------------------------------- interaction */

async function handleSubmit(event) {
  event.preventDefault();

  const query = input.value.trim();
  if (!query) {
    setStatus('Please enter a situation first.', 'error');
    input.focus();
    return;
  }

  const seq = (requestSeq += 1);
  progressRequestSeq = seq;
  setBusy(true);

  try {
    // Decode vectors even in fallback mode so a packaging mistake fails visibly.
    getVectors();

    let best = null;
    let usedFallback = modelUnavailable;

    if (!modelUnavailable) {
      try {
        if (!extractorPromise) {
          modelPercent = 0;
          setStatus('Loading the local language model (one-time download, then cached)\u2026');
        }
        const extractor = await loadExtractor();
        if (seq !== requestSeq) return;

        setStatus('Searching the passages\u2026');
        const output = await extractor(query, { pooling: 'mean', normalize: true });
        if (seq !== requestSeq) return;

        best = findBestSemantic(Float32Array.from(output.data));
      } catch (error) {
        console.error('HegelGPT: model unavailable, switching to keyword matching.', error);
        modelUnavailable = true;
        usedFallback = true;
      }
    }

    if (seq !== requestSeq) return;

    if (usedFallback) {
      best = best || findBestLexical(query);
      setStatus('The language model could not be loaded; this passage was matched by keyword.', 'note');
    } else {
      setStatus('');
    }

    showQuote(best);
  } catch (error) {
    if (seq !== requestSeq) return;
    console.error('HegelGPT:', error);
    setStatus('Something went wrong. Reload the page and try again.', 'error');
  } finally {
    if (seq === requestSeq) {
      progressRequestSeq = -1;
      setBusy(false);
    }
  }
}

let lastRandomId = null;

function showRandomQuote() {
  requestSeq += 1;
  progressRequestSeq = -1;
  if (busy) setBusy(false);
  setStatus('');

  let quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  if (QUOTES.length > 1) {
    while (quote.id === lastRandomId) {
      quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    }
  }
  lastRandomId = quote.id;
  showQuote(quote);
}

form.addEventListener('submit', handleSubmit);
randomButton.addEventListener('click', showRandomQuote);
input.addEventListener('input', () => {
  if (statusEl.classList.contains('error')) setStatus('');
});
