const fs = require('fs');

const html = fs.readFileSync('gemini_dumped.html', 'utf8');

// Look for query-content or user queries
const queries = [];
const responses = [];

// Gemini share DOM patterns
const userQueryRegex = /<div class="query-text[^"]*">([\s\S]*?)<\/div>/g;
let match;
while ((match = userQueryRegex.exec(html)) !== null) {
  queries.push(match[1].replace(/<[^>]+>/g, '').trim());
}

// Check message-content or markdown-body
const markdownRegex = /<(?:message-content|div class="markdown[^"]*")[\s\S]*?>([\s\S]*?)<\/(?:message-content|div)>/g;
while ((match = markdownRegex.exec(html)) !== null) {
  const text = match[1].replace(/<[^>]+>/g, '').trim();
  if (text.length > 50) {
    responses.push(text);
  }
}

console.log('--- QUERIES (' + queries.length + ') ---');
queries.forEach((q, i) => console.log(`[Q${i+1}]:\n${q}\n`));

console.log('--- RESPONSES (' + responses.length + ') ---');
responses.forEach((r, i) => console.log(`[R${i+1} (first 600 chars)]:\n${r.substring(0, 600)}\n...\n`));

// If empty, extract text inside <script> with WIZ_global_data or similar
if (queries.length === 0 && responses.length === 0) {
  const scriptRegex = /<script[^>]*>([\s\S]*?)<\/script>/g;
  while ((match = scriptRegex.exec(html)) !== null) {
    const s = match[1];
    if (s.includes('data:')) {
      console.log('Found script with data:, length:', s.length);
    }
  }
}
