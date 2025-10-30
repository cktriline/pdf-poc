const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'report_html_pages');

const titles = [
  'Alipurduar (15DMA)',
  'Alipurduar (30DMA)',
  'Bankura (15DMA)',
  'Bankura (30DMA)',
  'Birbhum (15DMA)',
  'Birbhum (30DMA)',
  'Coochbehar (15DMA)',
  'Coochbehar (30DMA)',
  'Dakshin Dinajpur (15DMA)',
  'Dakshin Dinajpur (30DMA)',
  'Darjeeling (15DMA)',
  'Darjeeling (30DMA)',
  'Hooghly (15DMA)',
  'Hooghly (30DMA)',
  'Howrah (15DMA)',
  'Howrah (30DMA)',
  'Jalpaiguri (15DMA)',
  'Jalpaiguri (30DMA)',
  'Jhargram (15DMA)',
  'Jhargram (30DMA)',
  'Kolkata Corporation (15DMA)',
  'Kolkata Corporation (30DMA)',
  'Malda (15DMA)',
  'Malda (30DMA)',
  'Murshidabad (15DMA)',
  'Murshidabad (30DMA)',
  'Nadia (15DMA)',
  'Nadia (30DMA)',
  'North 24-Parganas (15DMA)',
  'North 24-Parganas (30DMA)',
  'Paschim Bardhaman (15DMA)',
  'Paschim Bardhaman (30DMA)',
  'Pashchim Medinipur (15DMA)',
  'Pashchim Medinipur (30DMA)',
  'Purba Bardhaman (15DMA)',
  'Purba Bardhamman (30DMA)',
  'Purbo Medinipur (15DMA)',
  'Purbo Medinipur (30DMA)',
  'Purulia (15DMA)',
  'Purulia (30DMA)',
  'South 24-Parganas (15DMA)',
  'South 24-Parganas (30DMA)',
  'Uttar Dinajpur (15DMA)',
  'Uttar Dinajpur (30DMA)'
];

const template = (title, pageNum) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>West Bengal Survey Report - Page ${pageNum}</title>
    <style>
        html { margin: 0; padding: 0; width: 100%; height: 100%; }
        @page { margin: 0; size: A4 landscape; }
        body { margin: 0 !important; padding: 0 !important; font-family: 'Arial', sans-serif; background: white; color: #000; page-break-after: always; width: 100% !important; height: 100vh !important; min-height: 100vh !important; display: flex; flex-direction: column; position: relative; box-sizing: border-box; }
        .page-container { padding: 0 !important; margin: 0 !important; display: flex; flex-direction: column; width: 100% !important; height: 100vh !important; min-height: 100vh !important; position: relative; box-sizing: border-box; }
        .title { position: absolute; top: 40px; left: 40px; font-size: 48px; font-weight: 400; color: #000; font-family: 'Arial', sans-serif; margin: 0; padding: 0; }
        .footer { position: absolute; bottom: 20px; right: 40px; display: flex; justify-content: flex-end; align-items: center; }
        .page-number { font-size: 14px; color: #808080; font-weight: normal; }
    </style>
</head>
<body>
    <div class="page-container">
        <div class="title">${title}</div>
        <div class="footer"><div class="page-number">${pageNum}</div></div>
    </div>
</body>
</html>`;

const startPage = 55; // inclusive

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

titles.forEach((title, idx) => {
  const pageNum = startPage + idx;
  const file = path.join(outDir, `page_${String(pageNum).padStart(3, '0')}.html`);
  fs.writeFileSync(file, template(title, pageNum));
});

console.log(`Created pages ${startPage}-${startPage + titles.length - 1}`);
