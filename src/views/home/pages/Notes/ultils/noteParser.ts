export function parseNote(note: string) {
    const titleMatch = note.match(/^#\s+(.*)$/m);
    const title = titleMatch ? titleMatch[1] : "Untitled";
  
    const boldRegex = /\*\*(.+?)\*\*/g;
    const terms: string[] = [];
    let match;
  
    while ((match = boldRegex.exec(note)) !== null) {
      terms.push(match[1]);
    }
  
    return { title, terms };
  }
  