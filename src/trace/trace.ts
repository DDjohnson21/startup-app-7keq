export class Span {
  static async traceAsyncFn(fn: Function) {
    try {
      return await fn();
    } catch (error) {
      console.error("Tracing error:", error);
      throw error;
    }
  }
}