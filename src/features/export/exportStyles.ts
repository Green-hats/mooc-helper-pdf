export const SHARED_EXPORT_CSS = `
  .pdf-export-content,
  .pdf-export-content *,
  .pdf-export-content *::before,
  .pdf-export-content *::after {
    box-sizing: border-box;
  }

  .pdf-export-content {
    color-scheme: light;
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Segoe UI", Roboto, sans-serif;
    font-size: 14px;
    line-height: 1.75;
    color: #1a2027;
    background: #ffffff;
    overflow-wrap: break-word;
    word-wrap: break-word;
    -webkit-font-smoothing: antialiased;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .pdf-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    padding-bottom: 14px;
    margin-bottom: 18px;
    border-bottom: 2px solid #007fff;
  }

  .pdf-title {
    margin: 0;
    font-size: 20px;
    font-weight: 700;
    line-height: 1.4;
    color: #0a1929;
  }

  .pdf-meta {
    margin-top: 6px;
    font-size: 12px;
    color: #6f7e8c;
  }

  .pdf-print-btn {
    flex-shrink: 0;
    appearance: none;
    border: 1px solid #007fff;
    background: #007fff;
    color: #ffffff;
    font-size: 13px;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 6px;
    cursor: pointer;
    transition: background-color 0.15s ease;
  }

  .pdf-print-btn:hover {
    background: #0059b2;
  }

  .q-block {
    padding: 14px 4px;
    border-bottom: 1px solid #e7ebf0;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .q-block:last-child {
    border-bottom: none;
  }

  .q-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
  }

  .q-tag {
    display: inline-flex;
    align-items: center;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.4;
    color: #007fff;
    background: #f0f7ff;
    border: 1px solid #99ccf3;
    border-radius: 999px;
    padding: 1px 10px;
  }

  .q-score {
    font-size: 12px;
    font-weight: 600;
    color: #6f7e8c;
  }

  .q-title {
    font-size: 15px;
    font-weight: 700;
    line-height: 1.65;
    color: #1a2027;
    margin-bottom: 10px;
  }

  .q-options {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 6px;
  }

  .q-option {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 6px 10px;
    border-radius: 6px;
    border: 1px solid transparent;
    color: #2d3843;
  }

  .q-option.option-correct {
    color: #0059b2;
    font-weight: 600;
    background: #f0f7ff;
    border-color: #c2e0ff;
  }

  .q-indicator {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    margin-top: 3px;
    flex-shrink: 0;
  }

  .q-indicator svg {
    width: 16px;
    height: 16px;
    display: block;
  }

  .q-option-content {
    flex: 1;
    min-width: 0;
  }

  .q-callout {
    margin-top: 10px;
    padding: 10px 14px;
    border-radius: 6px;
    border-left: 3px solid #007fff;
    background: #f5f9ff;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .q-callout-label {
    display: block;
    font-size: 12px;
    font-weight: 700;
    color: #007fff;
    margin-bottom: 4px;
  }

  .q-callout-analyse {
    border-left-color: #0288d1;
    background: #f5faff;
    color: #3e5060;
    font-size: 13px;
  }

  .q-callout-analyse .q-callout-label {
    color: #0288d1;
  }

  .q-judge-item {
    padding: 4px 0;
  }

  .q-judge-item + .q-judge-item {
    border-top: 1px dashed #c2e0ff;
    margin-top: 4px;
    padding-top: 6px;
  }

  .q-empty {
    color: #6f7e8c;
    font-size: 13px;
  }

  .q-blank-area {
    margin-top: 10px;
    padding: 10px 14px;
    border-radius: 6px;
    border: 1px dashed #cdd2d7;
    min-height: 40px;
  }

  .q-blank-area-lg {
    min-height: 84px;
  }

  /* Rich HTML normalization inside MOOC question content */
  .pdf-export-content p {
    margin: 0.35em 0;
  }

  .pdf-export-content p:first-child {
    margin-top: 0;
  }

  .pdf-export-content p:last-child {
    margin-bottom: 0;
  }

  .pdf-export-content img {
    display: inline-block;
    max-width: 100%;
    height: auto;
    vertical-align: middle;
    border-radius: 4px;
    break-inside: avoid;
  }

  .pdf-export-content ul,
  .pdf-export-content ol {
    margin: 0.4em 0;
    padding-left: 1.6em;
  }

  .pdf-export-content li {
    margin: 0.2em 0;
  }

  .pdf-export-content pre {
    margin: 8px 0;
    padding: 10px 12px;
    border-radius: 6px;
    background: #f3f6f9;
    border: 1px solid #e0e3e7;
    font-family: Consolas, Menlo, Monaco, "Ubuntu Mono", monospace;
    font-size: 12.5px;
    line-height: 1.55;
    white-space: pre-wrap;
    word-break: break-word;
    overflow-x: auto;
    break-inside: avoid;
  }

  .pdf-export-content code {
    font-family: Consolas, Menlo, Monaco, "Ubuntu Mono", monospace;
    font-size: 0.9em;
    padding: 1px 5px;
    border-radius: 4px;
    background: #f3f6f9;
  }

  .pdf-export-content pre code {
    padding: 0;
    background: transparent;
    font-size: inherit;
  }

  .pdf-export-content table {
    width: 100%;
    max-width: 100%;
    margin: 8px 0;
    border-collapse: collapse;
    font-size: 13px;
  }

  .pdf-export-content th,
  .pdf-export-content td {
    border: 1px solid #cdd2d7;
    padding: 6px 10px;
    text-align: left;
    vertical-align: top;
  }

  .pdf-export-content th {
    background: #f3f6f9;
    font-weight: 700;
  }

  .pdf-export-content tr {
    break-inside: avoid;
  }

  .pdf-export-content blockquote {
    margin: 6px 0;
    padding: 4px 12px;
    border-left: 3px solid #cdd2d7;
    color: #3e5060;
  }

  .pdf-export-content sup,
  .pdf-export-content sub {
    line-height: 0;
    font-size: 0.78em;
  }

  .pdf-export-content a {
    color: #0072e5;
    text-decoration: underline;
    word-break: break-all;
  }

  @media print {
    @page {
      size: A4;
      margin: 14mm 12mm;
    }

    .pdf-print-btn {
      display: none !important;
    }
  }
`;

export const STANDALONE_PAGE_CSS = `
  html, body {
    margin: 0;
    padding: 0;
    background: #f3f6f9;
    color-scheme: light;
  }

  .pdf-page-shell {
    max-width: 840px;
    margin: 28px auto;
    padding: 36px 44px;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 2px 16px rgba(10, 25, 41, 0.08);
  }

  @media (max-width: 640px) {
    .pdf-page-shell {
      margin: 0;
      padding: 20px 16px;
      border-radius: 0;
      box-shadow: none;
    }
  }

  @media print {
    html, body {
      background: #ffffff !important;
    }

    .pdf-page-shell {
      max-width: none !important;
      margin: 0 !important;
      padding: 0 !important;
      border-radius: 0 !important;
      box-shadow: none !important;
    }
  }
`;
