// Bug-to-Story Generator

export function generateBugStory(bugDetails: string): string {
  const stories = {
    "syntax error": "Your app stumbled because it forgot how to speak the language of the compiler. A missing semicolon caused the confusion!",
    "null pointer exception": "Your app trusted an empty void, and the void betrayed it. Always check for null values!",
    "timeout error": "Your app waited too long for a response, and the clock ran out. Optimize your network requests!",
  };

  const bugType = Object.keys(stories).find((type) =>
    bugDetails.toLowerCase().includes(type)
  ) as keyof typeof stories | undefined; // Ensure bugType is typed correctly

  return (
    (bugType ? stories[bugType] : undefined) ||
    "Your app encountered an unknown adventure. Debugging will reveal the story!"
  );
}