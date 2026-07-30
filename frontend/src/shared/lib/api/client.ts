import {
  HttpError,
  type HttpResponse,
  type RequestOptions,
} from '@/shared/lib/api/http'
import {
  runErrorInterceptors,
  runRequestInterceptors,
  runResponseInterceptors,
} from '@/shared/lib/api/interceptors'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<HttpResponse<T>> {
  const url = `${API_BASE_URL}${path}`
  const intercepted = await runRequestInterceptors(url, options)

  try {
    if (!API_BASE_URL) {
      throw new HttpError(
        'API base URL is not configured. Use feature services with mocks in Sprint 1.',
        503,
      )
    }

    const response = await fetch(url, {
      method: intercepted.method ?? 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...intercepted.headers,
      },
      body:
        intercepted.body === undefined
          ? undefined
          : JSON.stringify(intercepted.body),
      signal: intercepted.signal,
    })

    const payload = (await response.json().catch(() => null)) as T

    if (!response.ok) {
      throw new HttpError('Request failed', response.status, payload)
    }

    const result: HttpResponse<T> = { data: payload, status: response.status }
    return runResponseInterceptors(result, url)
  } catch (error) {
    return runErrorInterceptors(error, url)
  }
}

export const apiClient = {
  get<T>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>) {
    return request<T>(path, { ...options, method: 'GET' })
  },
  post<T>(path: string, body?: unknown, options?: Omit<RequestOptions, 'method' | 'body'>) {
    return request<T>(path, { ...options, method: 'POST', body })
  },
  put<T>(path: string, body?: unknown, options?: Omit<RequestOptions, 'method' | 'body'>) {
    return request<T>(path, { ...options, method: 'PUT', body })
  },
  patch<T>(path: string, body?: unknown, options?: Omit<RequestOptions, 'method' | 'body'>) {
    return request<T>(path, { ...options, method: 'PATCH', body })
  },
  delete<T>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>) {
    return request<T>(path, { ...options, method: 'DELETE' })
  },
}
