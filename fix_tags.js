const fs = require('fs');
let html = fs.readFileSync('c:/Users/Divya Raj/Downloads/school/gyan-niketan-website/index.html', 'utf8');

// Fix split tags like </svg\n> or </i\n>
html = html.replace(/<\/([a-zA-Z0-9]+)\s+>/g, '</$1>');
// Fix split classes
html = html.replace(/<i\s+class=\"([^\"]+)\"\s+>/g, '<i class=\"$1\">');
// Fix split links
html = html.replace(/<a\s+href=\"([^\"]+)\"\s*>\s*Enquire Now\s+<i\s+class=\"([^\"]+)\"><\/i\s*>\s*<\/a\s*>/g, '<a href=\"$1\" class=\"btn-primary\">Enquire Now <i class=\"$2\"></i></a>');

fs.writeFileSync('c:/Users/Divya Raj/Downloads/school/gyan-niketan-website/index.html', html);
console.log('Fixed tags');
