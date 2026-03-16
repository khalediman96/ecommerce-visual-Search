export class ApiResponse {
  static success<T>(data: T, message = 'Success') {
    return { status: 'success', message, data }
  }

  static error(message: string, statusCode = 400) {
    return { status: 'error', message, statusCode }
  }

  static paginated<T>(data: T[], total: number, page: number, pages: number) {
    return { status: 'success', data, meta: { total, page, pages } }
  }
}
