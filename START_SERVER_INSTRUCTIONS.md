# Server Start Instructions for Dynamic Data

## 🚀 Quick Start

1. **Start the Server:**
```bash
cd /var/www/projects/pdf-poc
npm start
```

2. **Verify Server is Running:**
```bash
curl http://localhost:4001/api/report/page/4/data
```

3. **Open HTML Pages:**
- Open `report_html_pages/page_004.html` in browser
- Open `report_html_pages/page_005.html` in browser  
- Open `report_html_pages/page_006.html` in browser

4. **Check Browser Console:**
- Press F12 to open Developer Tools
- Check Console tab for data loading logs
- Should see: "✅ Data received, rendering table..."

## 📊 How It Works

1. **JSON Configuration**: Each page has a JSON file (`page_XXX.json`) with SQL queries
2. **API Endpoint**: `/api/report/page/:pageNumber/data` reads JSON and executes queries
3. **Database**: Queries run on `bh202504` database (instance & interview tables)
4. **Dynamic Rendering**: HTML pages fetch data via JavaScript and render in table

## 🔍 Troubleshooting

### Data Not Showing?

1. **Check Server Status:**
```bash
curl http://localhost:4001/api/report/page/4/data
```

2. **Check Database Connection:**
```bash
node test-page-data-api.js
```

3. **Check Browser Console:**
- Open page in browser
- Press F12 → Console tab
- Look for error messages

4. **Check Server Logs:**
- Look for query execution logs
- Check for database errors

## 📝 Files Modified

- `src/routes/wbpdf/report-page-data.routes.ts` - API endpoint
- `report_html_pages/page_004.json` - Queries for page 4
- `report_html_pages/page_005.json` - Queries for page 5
- `report_html_pages/page_006.json` - Queries for page 6
- `report_html_pages/page_004.html` - JavaScript for dynamic data
- `report_html_pages/page_005.html` - JavaScript for dynamic data
- `report_html_pages/page_006.html` - JavaScript for dynamic data


