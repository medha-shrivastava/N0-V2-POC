import type { HttpRequestConfig, HttpResponse, RequestInterceptor, ResponseInterceptor } from "./types";

const DEFAULT_API_BASE_URL = "/api";
const DEFAULT_SERVER_API_BASE_URL = "http://localhost:3000/api";

export class HttpClient {
  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];
  private baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? DEFAULT_API_BASE_URL;

  useRequest(interceptor: RequestInterceptor) {
    this.requestInterceptors.push(interceptor);
  }

  useResponse(interceptor: ResponseInterceptor) {
    this.responseInterceptors.push(interceptor);
  }

  private async runRequestInterceptors(config: HttpRequestConfig) {
    let next = config;
    for (const interceptor of this.requestInterceptors) next = await interceptor(next);
    return next;
  }

  private async runResponseInterceptors<T>(response: HttpResponse<T>) {
    let next = response;
    for (const interceptor of this.responseInterceptors) next = await interceptor(next);
    return next;
  }

  async request<T>(config: HttpRequestConfig): Promise<HttpResponse<T>> {
    const finalConfig = await this.runRequestInterceptors(config);
    const hasBody = finalConfig.body !== undefined;
    const res = await fetch(this.resolveUrl(finalConfig.url), {
      method: finalConfig.method,
      headers: {
        ...(hasBody ? { "Content-Type": "application/json" } : {}),
        ...finalConfig.headers,
      },
      body: hasBody ? JSON.stringify(finalConfig.body) : undefined,
    });

    if (!res.ok) throw new Error("Failed to fetch");

    const response: HttpResponse<T> = { status: res.status, data: (await res.json()) as T };
    return this.runResponseInterceptors(response);
  }

  get<T>(url: string, headers?: Record<string, string>) {
    return this.request<T>({ method: "GET", url, headers });
  }

  post<T>(url: string, body?: unknown, headers?: Record<string, string>) {
    return this.request<T>({ method: "POST", url, body, headers });
  }

  patch<T>(url: string, body?: unknown, headers?: Record<string, string>) {
    return this.request<T>({ method: "PATCH", url, body, headers });
  }

  delete<T>(url: string, headers?: Record<string, string>) {
    return this.request<T>({ method: "DELETE", url, headers });
  }

  private resolveUrl(url: string) {
    if (/^https?:\/\//.test(url)) return url;
    const configuredBaseUrl = this.baseUrl.replace(/\/$/, "");
    const baseUrl =
      typeof window === "undefined" && configuredBaseUrl.startsWith("/")
        ? (process.env.BACKEND_API_BASE_URL ?? DEFAULT_SERVER_API_BASE_URL).replace(/\/$/, "")
        : configuredBaseUrl;
    const endpoint = url.startsWith("/") ? url : `/${url}`;
    return `${baseUrl}${endpoint}`;
  }
}
