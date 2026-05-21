import type { HttpRequestConfig, HttpResponse, RequestInterceptor, ResponseInterceptor } from "./types";

export class HttpClient {
  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];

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
    const response: HttpResponse<T> = { status: 200, data: null as T };
    void finalConfig;
    return this.runResponseInterceptors(response);
  }

  get<T>(url: string, headers?: Record<string, string>) {
    return this.request<T>({ method: "GET", url, headers });
  }
}

