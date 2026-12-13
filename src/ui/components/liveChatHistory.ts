import type { Message } from "src/types";

/** Replace partial transcripts in place and serialize history writes, including the final save. */
export class LiveChatHistory {
  private transcript: Message[] = [];
  // Live replaces its entire partial transcript on every update. Keep chat
  // replies separately, anchored to the number of spoken messages preceding them.
  private replies: { after: number; messages: Message[] }[] = [];
  private timer: number | null = null;
  private saving: Promise<void> = Promise.resolve();
  private finished = false;
  readonly initialMessages: Message[];

  constructor(
    messages: Message[],
    private save: (messages: Message[]) => Promise<void>,
    private onError: (error: unknown) => void,
  ) {
    this.initialMessages = [...messages];
  }

  get messages(): Message[] {
    const merged = [...this.transcript];
    for (let i = this.replies.length - 1; i >= 0; i--) {
      const { after, messages } = this.replies[i];
      merged.splice(after, 0, ...messages);
    }
    return [...this.initialMessages, ...merged];
  }

  appendReply(prompt: Message, reply: Message, feedback: boolean): Message[] | null {
    if (this.finished) return null;
    const previous = this.replies[this.replies.length - 1];
    const hasSpeech = this.transcript.slice(previous?.after ?? 0).some(message => message.role === "user");
    this.replies.push({ after: this.transcript.length, messages: hasSpeech && !feedback ? [reply] : [prompt, reply] });
    return this.update(this.transcript);
  }

  update(transcript: Message[]): Message[] | null {
    if (this.finished) return null;
    this.transcript = [...transcript];
    this.clearTimer();
    if (transcript.length || this.replies.length) this.timer = window.setTimeout(() => {
      this.timer = null;
      this.enqueueSave();
    }, 1000);
    return this.messages;
  }

  finish(transcript: Message[]): Promise<void> {
    if (this.finished) return this.saving;
    this.finished = true;
    this.transcript = [...transcript];
    this.clearTimer();
    if (transcript.length || this.replies.length) this.enqueueSave();
    return this.saving;
  }

  private clearTimer() {
    if (this.timer !== null) window.clearTimeout(this.timer);
    this.timer = null;
  }

  private enqueueSave() {
    const snapshot = this.messages;
    this.saving = this.saving.then(() => this.save(snapshot)).catch(error => this.onError(error));
  }
}
