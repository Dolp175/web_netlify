// The HTML srcset tokenizer separates descriptors from URLs before interpreting
// commas. Splitting on commas would corrupt data URLs and legitimate URL paths.
// https://html.spec.whatwg.org/multipage/images.html#parse-a-srcset-attribute
export function srcsetCandidates(value) {
  const candidates = [];
  const whitespace = character => character !== undefined && /[\t\n\f\r ]/.test(character);
  let position = 0;
  while (position < value.length) {
    while (whitespace(value[position]) || value[position] === ',') position++;
    const start = position;
    while (position < value.length && !whitespace(value[position])) position++;
    let url = value.slice(start, position);
    if (!url) break;
    if (url.endsWith(',')) {
      url = url.replace(/,+$/, '');
    } else {
      // Descriptors (1x, 2x, 320w, etc.) do not alter resource existence. Keep
      // parentheses together as specified so an internal comma is not a split.
      let parentheses = false;
      while (position < value.length) {
        const character = value[position++];
        if (character === '(') parentheses = true;
        else if (character === ')') parentheses = false;
        else if (character === ',' && !parentheses) break;
      }
    }
    if (url) candidates.push(url);
  }
  return candidates;
}
