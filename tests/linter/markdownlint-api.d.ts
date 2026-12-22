declare module 'markdownlint-cli2/markdownlint' {
  export function getVersion(): string;
}

declare module 'markdownlint-cli2/markdownlint/promise' {
  export interface LintError {
    ruleNames: string[];
  }

  export interface ReadConfigResult {
    config: Record<string, unknown>;
    ignores: string[];
  }

  export function lint(options: {
    strings: Record<string, string>;
    config: Record<string, unknown>;
  }): Promise<Record<string, LintError[]>>;

  export function readConfig(
    file: string,
    parsers: unknown,
    fs?: typeof import('node:fs'),
  ): Promise<ReadConfigResult>;
}
