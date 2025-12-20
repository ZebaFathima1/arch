// Bug Fix Confidence Replay

export function generateFixReplay(changes: {
  file: string;
  line: number;
  oldCode: string;
  newCode: string;
}[]): string {
  return changes
    .map(
      (change, index) => `Change ${index + 1}:
File: ${change.file}
Line: ${change.line}
Old Code: ${change.oldCode}
New Code: ${change.newCode}
`
    )
    .join("\n---\n");
}

export function explainFixImpact(impact: string): string {
  return `Impact of Change: ${impact}`;
}