// Web Worker da voz neural (Piper, pt-BR). Roda fora da tela para não travar o app.
// Os arquivos wasm ficam no próprio site (/tts); o modelo de voz vem do Hugging Face
// na primeira vez e fica guardado no aparelho (OPFS).
import { TtsSession } from '@mintplex-labs/piper-tts-web';

const VOZ = 'pt_BR-faber-medium';
let sessao = null;
let iniciando = null;

function iniciar() {
  if (iniciando) return iniciando;
  iniciando = (async () => {
    sessao = await TtsSession.create({
      voiceId: VOZ,
      wasmPaths: {
        onnxWasm: self.location.origin + '/tts/',
        piperData: self.location.origin + '/tts/piper_phonemize.data',
        piperWasm: self.location.origin + '/tts/piper_phonemize.wasm',
      },
      progress: (p) => {
        if (p && p.total && String(p.url || '').endsWith('.onnx')) {
          self.postMessage({ tipo: 'progresso', pct: Math.round((p.loaded * 100) / p.total) });
        }
      },
    });
    await sessao.waitReady;
    // aquece o modelo com uma palavra curta
    await sessao.predict('Oi.');
    self.postMessage({ tipo: 'pronto' });
  })().catch((e) => {
    self.postMessage({ tipo: 'falhou', msg: String(e && e.message ? e.message : e) });
    throw e;
  });
  return iniciando;
}

self.onmessage = async (ev) => {
  const { tipo, id, texto } = ev.data || {};
  if (tipo === 'init') { iniciar().catch(() => {}); return; }
  if (tipo === 'falar') {
    try {
      await iniciar();
      const wav = await sessao.predict(texto);
      const buf = await wav.arrayBuffer();
      self.postMessage({ tipo: 'audio', id, wav: buf }, [buf]);
    } catch (e) {
      self.postMessage({ tipo: 'erro', id, msg: String(e && e.message ? e.message : e) });
    }
  }
};
