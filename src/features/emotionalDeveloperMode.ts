// Emotional Developer Mode

export function respondBasedOnSeverity(severity: "minor" | "major"): string {
  const responses = {
    minor: "Easy fix, you got this! 😊",
    major: "Don’t worry, I’ll handle this! 💪",
  };

  return responses[severity] || "Unknown severity level.";
}