const fs = require('fs');
const html = fs.readFileSync('c:/Users/Divya Raj/Downloads/school/gyan-niketan-website/index.html', 'utf8');

function findMismatch(html) {
    const stack = [];
    const divRegex = /<div(\s[^>]*|)>|<\/div>/g;
    let match;
    const lines = html.split('\n');

    while ((match = divRegex.exec(html)) !== null) {
        const fullTag = match[0];
        const lineNum = html.substring(0, match.index).split('\n').length;
        
        if (fullTag.startsWith('</')) {
            if (stack.length === 0) {
                console.log(`EXTRA CLOSING DIV at line ${lineNum}: ${lines[lineNum-1].trim()}`);
            } else {
                stack.pop();
            }
        } else {
            stack.push({ line: lineNum, content: lines[lineNum-1].trim() });
        }
    }

    stack.forEach(div => {
        console.log(`UNCLOSED DIV at line ${div.line}: ${div.content}`);
    });
}

findMismatch(html);
