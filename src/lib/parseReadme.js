import { marked } from 'marked';
import { FALLBACK_DATA } from './constants';

export function parseReadme(rawMarkdown) {
  try {
    const data = structuredClone(FALLBACK_DATA);

    // Extract version from badge or heading (e.g., "v2.9")
    const versionMatch = rawMarkdown.match(/v(\d+\.\d+)/);
    if (versionMatch) {
      data.meta = { ...data.meta, version: `v${versionMatch[1]}` };
    }

    // Extract description from first paragraph after the main heading
    const tokens = marked.lexer(rawMarkdown);
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].type === 'heading' && tokens[i].depth === 1) {
        // Look for the next paragraph
        for (let j = i + 1; j < Math.min(i + 5, tokens.length); j++) {
          if (tokens[j].type === 'paragraph' && tokens[j].text.length > 20) {
            data.meta.description = tokens[j].text
              .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // [text](url) → text
              .replace(/\*\*(.*?)\*\*/g, '$1')          // **bold** → bold
              .replace(/\*(.*?)\*/g, '$1')               // *italic* → italic
              .replace(/`([^`]*)`/g, '$1')               // `code` → code
              .trim();
            // Only use if it's a reasonable length for a hero description
            if (data.meta.description.length > 200) {
              data.meta.description = data.meta.description.slice(0, 200).replace(/\s+\S*$/, '') + '...';
            }
            break;
          }
        }
        break;
      }
    }

    return data;
  } catch {
    return FALLBACK_DATA;
  }
}
