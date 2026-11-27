const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Replace the padding in .riaura-gallery-section
const oldSectionRule = `.riaura-gallery-section {
            background: #F8F9FA;
            min-height: 100vh;
            width: 100%;
            padding: 35px clamp(20px, 3.5vw, 60px) 40px;
            border-top: 1px solid #EBECEF;
            position: relative;
            box-sizing: border-box;
            overflow: hidden;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }`;

const newSectionRule = `.riaura-gallery-section {
            background: #F8F9FA;
            min-height: 100vh;
            width: 100%;
            padding: clamp(90px, 11vh, 110px) clamp(20px, 3.5vw, 60px) clamp(25px, 3.5vh, 40px);
            scroll-margin-top: 80px;
            border-top: 1px solid #EBECEF;
            position: relative;
            box-sizing: border-box;
            overflow: hidden;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }`;

if (html.includes(oldSectionRule)) {
  html = html.replace(oldSectionRule, newSectionRule);
  console.log('Updated .riaura-gallery-section padding for navbar clearance.');
} else {
  console.warn('Could not find exact oldSectionRule');
}

fs.writeFileSync('index.html', html, 'utf8');
