import fs from 'fs';
import path from 'path';

const files = [
    { name: 'titan-watches-animated.html', out: 'src/pages/Home.jsx', componentName: 'Home' },
    { name: 'watch-details.html', out: 'src/pages/WatchDetails.jsx', componentName: 'WatchDetails' },
    { name: 'checkout.html', out: 'src/pages/Checkout.jsx', componentName: 'Checkout' }
];

let globalCss = '';

function convertHtmlToReact(htmlContent, componentName) {
    // Extract CSS
    const styleRegex = /<style>([\s\S]*?)<\/style>/gi;
    let match;
    while((match = styleRegex.exec(htmlContent)) !== null) {
        globalCss += match[1] + '\n';
    }
    
    // Extract everything between <body...> and </body>
    let body = htmlContent;
    let bodyParts = htmlContent.split(/<body[^>]*>/i);
    if (bodyParts.length > 1) {
        body = bodyParts[1].split(/<\/body>/i)[0];
    } else {
        // Fallback: manually strip DOCTYPE, html, head
        body = body.replace(/<!DOCTYPE html>/gi, '');
        body = body.replace(/<html[^>]*>|<\/html>/gi, '');
        body = body.replace(/<head>[\s\S]*?<\/head>/gi, '');
    }

    body = body.replace(/<\/?body[^>]*>/gi, '');

    // Remove scripts
    const scriptRegex = /<script([\s\S]*?)>([\s\S]*?)<\/script>/gi;
    let scriptsToRun = '';
    body = body.replace(scriptRegex, (full, attrs, content) => {
        if (!attrs.includes("src")) {
            scriptsToRun += content + '\n';
        }
        return '';
    });

    // Standard replacements
    body = body.replace(/class=/g, 'className=');
    body = body.replace(/for=/g, 'htmlFor=');
    
    // style="..." -> style={{...}}
    body = body.replace(/style="([^"]*)"/g, (m, p1) => {
        let styleStr = p1.trim();
        if (styleStr.endsWith(';')) styleStr = styleStr.slice(0, -1);
        let rules = styleStr.split(';').map(rule => rule.trim()).filter(Boolean);
        let reactStyle = {};
        for (let rule of rules) {
            let [key, val] = rule.split(':').map(s => s.trim());
            if (key && val) {
                if(key.includes('-')) {
                    key = key.replace(/-([a-z])/g, g => g[1].toUpperCase());
                }
                reactStyle[key] = val;
            }
        }
        return `style={${JSON.stringify(reactStyle)}}`;
    });
    
    // Self-closing tags fixing
    body = body.replace(/<(img|input|hr|br|link|meta|source|rect|circle|path|ellipse|polygon|polyline)([^>]*?)(?<!\/)>/gi, '<$1$2 />');

    // Make handlers safe
    body = body.replace(/onclick="([^"]*)"/g, '/* onClick="$1" */');
    body = body.replace(/onchange="([^"]*)"/g, '/* onChange="$1" */');
    
    // Invalid JSX attributes
    body = body.replace(/xmlns:xlink/g, 'xmlnsXlink');
    body = body.replace(/xml:space/g, 'xmlSpace');
    body = body.replace(/fill-opacity/g, 'fillOpacity');
    body = body.replace(/stroke-width/g, 'strokeWidth');
    body = body.replace(/stroke-linejoin/g, 'strokeLinejoin');
    body = body.replace(/stroke-linecap/g, 'strokeLinecap');
    body = body.replace(/clip-path/g, 'clipPath');
    body = body.replace(/fill-rule/g, 'fillRule');
    body = body.replace(/allowfullscreen=""/gi, 'allowFullScreen');
    body = body.replace(/allowfullscreen/gi, 'allowFullScreen');
    body = body.replace(/viewbox/gi, 'viewBox');
    body = body.replace(/autoplay/gi, 'autoPlay');
    body = body.replace(/playsinline/gi, 'playsInline');
    body = body.replace(/muted/g, 'muted={true}');
    
    // Remove comments
    body = body.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');
    
    // Clean any remaining outer DOCTYPE if something bizarre happened
    body = body.replace(/<!DOCTYPE html>/gi, '');

    let jsx = `
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ${componentName}() {
    const navigate = useNavigate();

    useEffect(() => {
        /*
${scriptsToRun.replace(/\*\//g, '* /')}
        */
    }, []);

    return (
        <React.Fragment>
            ${body}
        </React.Fragment>
    );
}
`;
    return jsx;
}

if (!fs.existsSync('src/pages')) {
    fs.mkdirSync('src/pages', { recursive: true });
}

for (let file of files) {
    let sourcePath = path.join('..', 'watch website', file.name);
    let htmlContent = fs.readFileSync(sourcePath, 'utf8');
    let jsx = convertHtmlToReact(htmlContent, file.componentName);
    fs.writeFileSync(file.out, jsx);
}

fs.writeFileSync('src/index.css', globalCss);
console.log('Conversion completed.');
