const fs = require('fs');
const html = fs.readFileSync('c:/Users/Divya Raj/Downloads/school/gyan-niketan-website/index.html', 'utf8');

function checkTags(html) {
    const stack = [];
    const tagRegex = /<\/?([a-zA-Z0-9]+)(\s[^>]*)?>/g;
    let match;
    const selfClosing = new Set(['img', 'br', 'hr', 'link', 'meta', 'input', 'col', 'base', 'area', 'param', 'source', 'track', 'wbr', 'embed', '!doctype']);

    while ((match = tagRegex.exec(html)) !== null) {
        const fullTag = match[0];
        const tagName = match[1].toLowerCase();
        const isClosing = fullTag.startsWith('</');

        if (tagName.startsWith('!')) continue; // Skip comments and doctype

        if (selfClosing.has(tagName)) {
            if (isClosing) {
                console.log(`Self-closing tag ${tagName} should not have a closing tag.`);
            }
            continue;
        }

        if (isClosing) {
            if (stack.length === 0) {
                console.log(`Unexpected closing tag: ${tagName} at position ${match.index}`);
            } else {
                const last = stack.pop();
                if (last.name !== tagName) {
                    console.log(`Mismatched closing tag: expected ${last.name}, found ${tagName} at position ${match.index}`);
                    console.log(`Opening tag was ${last.name} at position ${last.pos}`);
                }
            }
        } else {
            stack.push({ name: tagName, pos: match.index });
        }
    }

    while (stack.length > 0) {
        const last = stack.pop();
        console.log(`Unclosed tag: ${last.name} at position ${last.pos}`);
    }
}

checkTags(html);
