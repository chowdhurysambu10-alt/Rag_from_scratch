import { pipeline, env, mean_pooling } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';
env.allowLocalModels = false;
env.useBrowserCache = true;
env.backends.onnx.wasm.numThreads = 1;
let modelPromise = null;
let queue = Promise.resolve();
async function model() {
  if (!modelPromise) modelPromise = pipeline('feature-extraction', 'sentence-transformers/all-MiniLM-L6-v2', {
    revision: '1110a243fdf4706b3f48f1d95db1a4f5529b4d41', dtype: 'fp32', device: 'wasm',
    progress_callback: event => { if (event.status === 'progress' && String(event.file).endsWith('.onnx')) self.postMessage({ type: 'progress', progress: Math.round(event.progress || 0) }); }
  }).catch(error => { modelPromise = null; throw error; });
  return modelPromise;
}
self.onmessage = ({ data }) => {
  queue = queue.catch(() => {}).then(async () => {
    try {
      const extractor = await model();
      // Match SentenceTransformer max_seq_length, including long queries.
      const vectors = [];
      for (let i = 0; i < data.texts.length; i += 2) {
        const inputs = extractor.tokenizer(data.texts.slice(i,i+2).map(t => t.replace(/\n/g,' ').trim()), { padding: true, truncation: true, max_length: 256 });
        // Transformers.js truncates after special-token insertion. Restore BERT's
        // final SEP token to match the Python tokenizer at the 256-token limit.
        if (inputs.input_ids.dims[1] === 256) {
          for (let row = 0; row < inputs.input_ids.dims[0]; row++) {
            const last = row * 256 + 255;
            if (Number(inputs.attention_mask.data[last]) === 1) inputs.input_ids.data[last] = 102n;
          }
        }
        const result = await extractor.model(inputs);
        const output = mean_pooling(result.last_hidden_state, inputs.attention_mask).normalize(2, -1);
        vectors.push(...output.tolist());
      }
      self.postMessage({ id: data.id, vectors });
    } catch (error) { self.postMessage({ id: data.id, error: String(error.message || error) }); }
  });
};
