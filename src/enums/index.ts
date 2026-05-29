export enum EDeviceUseStatus {
  // 未开始
  NOT_STARTED,

  // 进行中
  IN_PROGRESS,

  // 已结束
  ENDED,
}

export enum EHospitalSelect {
  // 历史记录
  HISTORY = 2,

  // 未开始 和 进行中
  NOT_STARTED_AND_IN_PROGRESS = 3,
}

type Task<T> = (prev: T | undefined) => Promise<T> | T
export class TaskExecutionQueue<T> {
  private queue: Task<T>[] = []
  private isProcessing: boolean = false
  private lastResult: T | undefined = undefined
  constructor() {
    this.queue = []
    this.isProcessing = false
    this.lastResult = undefined
  }

  add(task: Task<T>): void {
    this.queue.push(task)
    this.process()
  }

  async process(): Promise<void> {
    if (this.isProcessing || this.queue.length === 0) return

    this.isProcessing = true
    const task = this.queue.shift()

    if (!task) return

    try {
      this.lastResult = await task(this.lastResult)
    // eslint-disable-next-line no-useless-catch
    } catch (e) {
      throw e
    } finally {
      this.isProcessing = false
      this.process()
    }
  }

  getLastResult(): T | undefined {
    return this.lastResult
  }
}
