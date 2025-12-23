// OllamaServices.ts
export interface OllamaOptions {
  temperature?: number;
  top_p?: number;
  top_k?: number;
  num_predict?: number;
}

export interface OllamaRequest {
  model?: string;
  prompt: string;
  stream?: boolean;
  options?: OllamaOptions;
}

export interface OllamaResponse {
  model: string;
  created_at: string;
  response: string;
  done: boolean;
  total_duration?: number;
  load_duration?: number;
  prompt_eval_count?: number;
  eval_count?: number;
  eval_duration?: number;
}

const DEFAULT_CONFIG = {
  host: "http://localhost:7869/api",
  model: "qwen2.5:7b",
  temperature: 0.8,
  timeout: 60000, // 60 วินาที
};

export async function OllamaServices(
  prompt: string,
  options?: Partial<OllamaOptions>
): Promise<OllamaResponse> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), DEFAULT_CONFIG.timeout);

  try {
    const res = await fetch(`${DEFAULT_CONFIG.host}/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: DEFAULT_CONFIG.model,
        prompt: prompt,
        stream: false,
        options: {
          temperature: options?.temperature ?? DEFAULT_CONFIG.temperature,
          ...options,
        },
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status} - ${res.statusText}`);
    }

    return await res.json();
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof Error) {
      if (error.name === "AbortError") {
        throw new Error("คำขอหมดเวลา (Timeout)");
      }
      throw new Error(`เกิดข้อผิดพลาด: ${error.message}`);
    }
    throw new Error("เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ");
  }
}

// ฟังก์ชันเพิ่มเติมสำหรับ streaming (ถ้าต้องการใช้ในอนาคต)
export async function* OllamaServicesStream(
  prompt: string,
  options?: Partial<OllamaOptions>
): AsyncGenerator<string, void, unknown> {
  const res = await fetch(`${DEFAULT_CONFIG.host}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: DEFAULT_CONFIG.model,
      prompt: prompt,
      stream: true,
      options: {
        temperature: options?.temperature ?? DEFAULT_CONFIG.temperature,
        ...options,
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`HTTP Error: ${res.status}`);
  }

  const reader = res.body?.getReader();
  const decoder = new TextDecoder();

  if (!reader) {
    throw new Error("ไม่สามารถอ่าน response body ได้");
  }

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split("\n").filter((line) => line.trim());

      for (const line of lines) {
        try {
          const json = JSON.parse(line);
          if (json.response) {
            yield json.response;
          }
        } catch {
          // Skip invalid JSON
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
}