import type { RequestOptions } from '@/shared/lib/api/http'

export type RequestInterceptor = (
  url: string,
  options: RequestOptions,
) => RequestOptions | Promise<RequestOptions>

export type ResponseInterceptor = <T>(
  response: T,
  url: string,
) => T | Promise<T>

export type ErrorInterceptor = (error: unknown, url: string) => never | Promise<never>

const requestInterceptors: RequestInterceptor[] = []
const responseInterceptors: ResponseInterceptor[] = []
const errorInterceptors: ErrorInterceptor[] = []

export function addRequestInterceptor(interceptor: RequestInterceptor) {
  requestInterceptors.push(interceptor)
}

export function addResponseInterceptor(interceptor: ResponseInterceptor) {
  responseInterceptors.push(interceptor)
}

export function addErrorInterceptor(interceptor: ErrorInterceptor) {
  errorInterceptors.push(interceptor)
}

export async function runRequestInterceptors(
  url: string,
  options: RequestOptions,
): Promise<RequestOptions> {
  let next = options
  for (const interceptor of requestInterceptors) {
    next = await interceptor(url, next)
  }
  return next
}

export async function runResponseInterceptors<T>(
  response: T,
  url: string,
): Promise<T> {
  let next = response
  for (const interceptor of responseInterceptors) {
    next = await interceptor(next, url)
  }
  return next
}

export async function runErrorInterceptors(
  error: unknown,
  url: string,
): Promise<never> {
  for (const interceptor of errorInterceptors) {
    await interceptor(error, url)
  }
  throw error
}
