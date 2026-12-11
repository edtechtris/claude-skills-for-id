const d = require('docx');
const fs = require('fs');

// Palette — reassign these to match the client's brand.
const PURPLE = '1A5632';   // HEADING (dark)
const GREEN = '339933';    // ACCENT (rules, table headers)
const CYAN = '2E8B2E';     // SUB-HEADING
const GREY = 'C8C8C8';     // borders
const DARK = '2B2B2B';
const LIGHTFILL = 'F1F7F1';// callout fill
const GREENFILL = 'EAF4EA';// alt callout fill

const CONTENT_W = 9360; // Letter, 1" margins

function P(text, opts = {}) {
  return new d.Paragraph({
    spacing: { after: opts.after === undefined ? 140 : opts.after, line: 276 },
    alignment: opts.align,
    indent: opts.indent,
    children: [new d.TextRun({
      text,
      font: 'Calibri',
      size: opts.size || 21,
      bold: opts.bold || false,
      italics: opts.italics || false,
      color: opts.color || DARK,
    })],
  });
}

// Rich paragraph from array of {t, bold, italics, color, size}
function RP(runs, opts = {}) {
  return new d.Paragraph({
    spacing: { after: opts.after === undefined ? 140 : opts.after, line: 276 },
    indent: opts.indent,
    children: runs.map(r => new d.TextRun({
      text: r.t,
      font: 'Calibri',
      size: r.size || opts.size || 21,
      bold: !!r.bold,
      italics: !!r.italics,
      color: r.color || opts.color || DARK,
    })),
  });
}

function H1(text) {
  return new d.Paragraph({
    heading: d.HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 120 },
    border: { bottom: { color: GREEN, size: 12, space: 6, style: d.BorderStyle.SINGLE } },
    children: [new d.TextRun({ text, font: 'Calibri', size: 30, bold: true, color: PURPLE })],
  });
}

function H2(text) {
  return new d.Paragraph({
    heading: d.HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 100 },
    children: [new d.TextRun({ text, font: 'Calibri', size: 25, bold: true, color: PURPLE })],
  });
}

function H3(text) {
  return new d.Paragraph({
    heading: d.HeadingLevel.HEADING_3,
    spacing: { before: 220, after: 80 },
    children: [new d.TextRun({ text, font: 'Calibri', size: 22, bold: true, color: DARK })],
  });
}

function bullet(text, opts = {}) {
  return new d.Paragraph({
    numbering: { reference: 'bul', level: opts.level || 0 },
    spacing: { after: 70, line: 276 },
    children: [new d.TextRun({ text, font: 'Calibri', size: 21, color: DARK, bold: opts.bold })],
  });
}

function bulletRich(runs, opts = {}) {
  return new d.Paragraph({
    numbering: { reference: 'bul', level: opts.level || 0 },
    spacing: { after: 70, line: 276 },
    children: runs.map(r => new d.TextRun({
      text: r.t, font: 'Calibri', size: 21, bold: !!r.bold, italics: !!r.italics, color: r.color || DARK,
    })),
  });
}

function numbered(text) {
  return new d.Paragraph({
    numbering: { reference: 'num', level: 0 },
    spacing: { after: 70, line: 276 },
    children: [new d.TextRun({ text, font: 'Calibri', size: 21, color: DARK })],
  });
}

function cell(content, opts = {}) {
  const paras = (Array.isArray(content) ? content : [content]).map((c, i) =>
    typeof c === 'string'
      ? new d.Paragraph({
          spacing: { before: 40, after: 40, line: 260 },
          children: [new d.TextRun({ text: c, font: 'Calibri', size: opts.size || 19, bold: opts.bold, italics: opts.italics, color: opts.color || DARK })],
        })
      : c
  );
  return new d.TableCell({
    width: { size: opts.width, type: d.WidthType.DXA },
    shading: opts.fill ? { type: d.ShadingType.CLEAR, fill: opts.fill, color: 'auto' } : undefined,
    margins: { top: 80, bottom: 80, left: 110, right: 110 },
    verticalAlign: d.VerticalAlign.TOP,
    children: paras,
  });
}

function table(widths, headerRow, bodyRows, opts = {}) {
  const rows = [];
  if (headerRow) {
    rows.push(new d.TableRow({
      tableHeader: true,
      children: headerRow.map((t, i) => cell(t, { width: widths[i], bold: true, color: 'FFFFFF', fill: opts.headerFill || '339933', size: 19 })),
    }));
  }
  bodyRows.forEach((r, ri) => {
    rows.push(new d.TableRow({
      children: r.map((t, i) => cell(t, {
        width: widths[i],
        fill: ri % 2 === 1 ? 'F7FAF7' : undefined,
        size: opts.size || 19,
      })),
    }));
  });
  return new d.Table({
    columnWidths: widths,
    width: { size: widths.reduce((a, b) => a + b, 0), type: d.WidthType.DXA },
    borders: {
      top: { style: d.BorderStyle.SINGLE, size: 4, color: GREY },
      bottom: { style: d.BorderStyle.SINGLE, size: 4, color: GREY },
      left: { style: d.BorderStyle.SINGLE, size: 4, color: GREY },
      right: { style: d.BorderStyle.SINGLE, size: 4, color: GREY },
      insideHorizontal: { style: d.BorderStyle.SINGLE, size: 4, color: GREY },
      insideVertical: { style: d.BorderStyle.SINGLE, size: 4, color: GREY },
    },
    rows,
  });
}

// Callout box
function callout(titleText, lines, fill = LIGHTFILL, barColor = PURPLE) {
  const kids = [];
  if (titleText) {
    kids.push(new d.Paragraph({
      spacing: { after: 80 },
      children: [new d.TextRun({ text: titleText, font: 'Calibri', size: 21, bold: true, color: barColor })],
    }));
  }
  lines.forEach(l => {
    const runs = typeof l === 'string' ? [{ t: l }] : l;
    kids.push(new d.Paragraph({
      spacing: { after: 70, line: 270 },
      children: runs.map(r => new d.TextRun({
        text: r.t, font: 'Calibri', size: 20, bold: !!r.bold, italics: !!r.italics, color: r.color || DARK,
      })),
    }));
  });
  return new d.Table({
    columnWidths: [CONTENT_W],
    width: { size: CONTENT_W, type: d.WidthType.DXA },
    borders: {
      top: { style: d.BorderStyle.SINGLE, size: 2, color: fill },
      bottom: { style: d.BorderStyle.SINGLE, size: 2, color: fill },
      right: { style: d.BorderStyle.SINGLE, size: 2, color: fill },
      left: { style: d.BorderStyle.SINGLE, size: 24, color: barColor },
      insideHorizontal: { style: d.BorderStyle.NONE, size: 0, color: fill },
      insideVertical: { style: d.BorderStyle.NONE, size: 0, color: fill },
    },
    rows: [new d.TableRow({
      children: [new d.TableCell({
        width: { size: CONTENT_W, type: d.WidthType.DXA },
        shading: { type: d.ShadingType.CLEAR, fill, color: 'auto' },
        margins: { top: 140, bottom: 140, left: 200, right: 160 },
        children: kids,
      })],
    })],
  });
}

function spacer(h = 120) {
  return new d.Paragraph({ spacing: { after: h }, children: [] });
}

function titleBlock(title, subtitle, meta) {
  const out = [];
  out.push(new d.Paragraph({
    spacing: { before: 0, after: 60 },
    children: [new d.TextRun({ text: title, font: 'Calibri', size: 44, bold: true, color: PURPLE })],
  }));
  out.push(new d.Paragraph({
    spacing: { after: 140 },
    border: { bottom: { color: GREEN, size: 18, space: 8, style: d.BorderStyle.SINGLE } },
    children: [new d.TextRun({ text: subtitle, font: 'Calibri', size: 26, color: DARK })],
  }));
  meta.forEach(m => out.push(new d.Paragraph({
    spacing: { after: 40 },
    children: [
      new d.TextRun({ text: m[0] + '  ', font: 'Calibri', size: 19, bold: true, color: PURPLE }),
      new d.TextRun({ text: m[1], font: 'Calibri', size: 19, color: DARK }),
    ],
  })));
  return out;
}

function docOptions(children, footerText) {
  return {
    creator: 'Course Outline Creator',
    styles: {
      default: {
        document: { run: { font: 'Calibri', size: 21, color: DARK } },
      },
    },
    numbering: {
      config: [
        {
          reference: 'bul',
          levels: [
            { level: 0, format: d.LevelFormat.BULLET, text: '\u2022', alignment: d.AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 360, hanging: 220 } }, run: { color: PURPLE } } },
            { level: 1, format: d.LevelFormat.BULLET, text: '\u25E6', alignment: d.AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 720, hanging: 220 } }, run: { color: PURPLE } } },
          ],
        },
        {
          reference: 'num',
          levels: [
            { level: 0, format: d.LevelFormat.DECIMAL, text: '%1.', alignment: d.AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 360, hanging: 240 } }, run: { bold: true, color: PURPLE } } },
          ],
        },
      ],
    },
    sections: [{
      properties: {
        page: {
          size: { width: 12240, height: 15840 },
          margin: { top: 1080, bottom: 1080, left: 1440, right: 1440 },
        },
      },
      footers: {
        default: new d.Footer({
          children: [new d.Paragraph({
            border: { top: { color: GREY, size: 6, space: 6, style: d.BorderStyle.SINGLE } },
            tabStops: [{ type: d.TabStopType.RIGHT, position: CONTENT_W }],
            children: [
              new d.TextRun({ text: footerText, font: 'Calibri', size: 16, color: '767676' }),
              new d.TextRun({ text: '\t', font: 'Calibri', size: 16 }),
              new d.TextRun({ children: [d.PageNumber.CURRENT], font: 'Calibri', size: 16, color: '767676' }),
            ],
          })],
        }),
      },
      children,
    }],
  };
}

module.exports = { d, P, RP, H1, H2, H3, bullet, bulletRich, numbered, table, cell, callout, spacer, titleBlock, docOptions, PURPLE, GREEN, CYAN, GREY, DARK, LIGHTFILL, GREENFILL, CONTENT_W };
