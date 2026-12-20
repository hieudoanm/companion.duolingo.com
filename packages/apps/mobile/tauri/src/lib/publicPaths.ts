/**
 * Public asset base path. Empty for the Tauri build; set `BASE_PATH` at build
 * time if the static export is ever served under a sub-path.
 */
export const PUBLIC_BASE: string = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const WORDS_URL = `${PUBLIC_BASE}/data/words.json`;
export const MODEL_URI = `${PUBLIC_BASE}/models/sign-model.onnx`;
