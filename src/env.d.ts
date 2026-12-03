/** Chromium's User-Agent Client Hints, missing from TypeScript's DOM types. */
interface Navigator {
  readonly userAgentData?: {
    readonly platform: string;
    getHighEntropyValues(hints: string[]): Promise<{ architecture?: string }>;
  };
}
