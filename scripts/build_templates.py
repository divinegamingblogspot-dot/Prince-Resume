#!/usr/bin/env python3
"""Builds the three free spreadsheet templates in files/ (they open in Google Sheets and Excel).
Yellow cells are for typing; everything else is a formula. Sample rows are marked EXAMPLE.
Run:  python3 scripts/build_templates.py   then recalculate once in LibreOffice so previews show numbers."""
import datetime as dt, os
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter as L
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule
from openpyxl.chart import BarChart, Reference
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
F = 'Arial'; INK, BROWN, CREAM, LINE = '2B211A', '9A4B24', 'F6F1E8', 'E4DCCF'
IN = PatternFill('solid', fgColor='FFFBE0'); HEAD = PatternFill('solid', fgColor=BROWN); SOFT = PatternFill('solid', fgColor=CREAM)
line = Border(*[Side(style='thin', color=LINE)] * 4); INR = '"₹"#,##0;[Red]-"₹"#,##0;"-"'; DATE = 'dd-mmm-yyyy'; PCT = '0.0%'

def sheet(wb, name, title, sub, widths):
    ws = wb.create_sheet(name); ws.sheet_view.showGridLines = False
    for i, w in enumerate(widths, 1): ws.column_dimensions[L(i)].width = w
    ws['A1'] = title; ws['A1'].font = Font(name=F, size=16, bold=True, color=INK); ws['A2'] = sub; ws['A2'].font = Font(name=F, size=10, color='6B645B'); ws.row_dimensions[1].height = 26
    return ws
def header(ws, row, names):
    for i, n in enumerate(names, 1):
        c = ws.cell(row, i, n); c.font = Font(name=F, size=10, bold=True, color='FFFFFF'); c.fill = HEAD; c.border = line; c.alignment = Alignment(wrap_text=True, vertical='center', horizontal='center')
    ws.row_dimensions[row].height = 32; ws.freeze_panes = ws.cell(row + 1, 3); ws.auto_filter.ref = f'A{row}:{L(len(names))}{row}'
def cell(ws, ref, v=None, fmt=None, inp=False, bold=False, align=None):
    c = ws[ref]
    if v is not None: c.value = v
    c.font = Font(name=F, size=10, bold=bold, color='0000FF' if inp and not isinstance(v, str) else INK); c.border = line
    if inp: c.fill = IN
    if fmt: c.number_format = fmt
    if align: c.alignment = Alignment(horizontal=align)
    return c
def pick(ws, ref, items, msg=''):
    d = DataValidation(type='list', formula1='"' + ','.join(items) + '"', allow_blank=True); d.error = 'Choose a value from the list'; d.prompt = msg or None; ws.add_data_validation(d); d.add(ref)
def tint(ws, ref, formula, bg, fg): ws.conditional_formatting.add(ref, FormulaRule(formula=[formula], fill=PatternFill('solid', bgColor=bg), font=Font(color=fg, bold=True)))
def readme(wb, title, steps):
    ws = wb.active; ws.title = 'Start here'; ws.sheet_view.showGridLines = False; ws.column_dimensions['A'].width = 5; ws.column_dimensions['B'].width = 96
    ws['A1'] = title; ws['A1'].font = Font(name=F, size=18, bold=True, color=INK); ws['A2'] = 'Free template by marketerr. Works in Google Sheets (File > Import) and Excel.'; ws['A2'].font = Font(name=F, size=10, color='6B645B'); r = 4
    for n, t in enumerate(steps, 1):
        ws.cell(r, 1, n).font = Font(name=F, size=11, bold=True, color=BROWN); c = ws.cell(r, 2, t); c.font = Font(name=F, size=11, color=INK); c.alignment = Alignment(wrap_text=True, vertical='top'); ws.row_dimensions[r].height = 16 * (len(t) // 92 + 1) + 6; r += 1
    c = ws.cell(r + 1, 2, 'Yellow cells are for you to fill in'); c.fill = IN; c.font = Font(name=F, size=10, bold=True); c.border = line
    ws.cell(r + 2, 2, 'White cells are formulas. Do not type over them.').font = Font(name=F, size=10)
    ws.cell(r + 3, 2, 'Rows marked EXAMPLE are made up. Clear them before you start.').font = Font(name=F, size=10)
    ws.cell(r + 5, 2, 'Need this connected to your website, courier or WhatsApp? marketerr.divinegamingblogspot.workers.dev/start-a-project').font = Font(name=F, size=10, color=BROWN)
def tiles(ws, row, items):
    for i, (label, f, fmt) in enumerate(items):
        col = 1 + i * 2; a = ws.cell(row, col, label); a.font = Font(name=F, size=9, color='6B645B'); a.fill = SOFT; b = ws.cell(row + 1, col, f); b.font = Font(name=F, size=16, bold=True, color=BROWN); b.number_format = fmt; b.fill = SOFT; b.alignment = Alignment(horizontal='left')
        ws.merge_cells(start_row=row, start_column=col, end_row=row, end_column=col + 1); ws.merge_cells(start_row=row + 1, start_column=col, end_row=row + 1, end_column=col + 1)
    ws.row_dimensions[row + 1].height = 28
D = dt.date

# ---------- 1. stock ----------
def stock():
    wb = Workbook(); readme(wb, 'Stock tracker', ['Products: list each item once with its cost, price, opening stock and the level at which you reorder.', 'Movements: add one row every time stock comes in, goes out, is returned or is damaged. Pick the SKU from the list.', 'Products then shows the current stock, its value and a status on its own.', 'Dashboard: see stock value, what is low, and a ready-made reorder list.', 'To correct a stock count, add a Correction row (a minus number lowers the stock). Do not change the opening stock.'])
    p = sheet(wb, 'Products', 'Products', 'One row per SKU. Columns I to N work themselves out.', [14, 30, 16, 12, 12, 12, 12, 12, 10, 10, 12, 14, 14, 9]); H = 4; N = 200; a, z = H + 1, H + N
    header(p, H, ['SKU', 'Product', 'Category', 'Unit cost (₹)', 'Selling price (₹)', 'Opening stock', 'Reorder level', 'Order quantity', 'Came in', 'Went out', 'Stock now', 'Stock value (₹)', 'Status', 'Low no.'])
    ex = [('EX-001', 'EXAMPLE Cotton saree, blue', 'Sarees', 450, 899, 40, 15, 50), ('EX-002', 'EXAMPLE Silk dupatta', 'Dupattas', 220, 499, 25, 20, 40), ('EX-003', 'EXAMPLE Steel bottle 1 L', 'Home', 180, 349, 60, 25, 60), ('EX-004', 'EXAMPLE USB cable 2 m', 'Electronics', 55, 149, 120, 50, 100)]
    for i in range(N):
        r = a + i; row = ex[i] if i < len(ex) else (None,) * 8
        for c, v in enumerate(row, 1): cell(p, f'{L(c)}{r}', v, INR if c in (4, 5) else None, True)
        m = "Movements!$C$5:$C$1004,Movements!$B$5:$B$1004,$A%d,Movements!$D$5:$D$1004," % r
        s = lambda t: f'SUMIFS(Movements!$E$5:$E$1004,Movements!$B$5:$B$1004,$A{r},Movements!$D$5:$D$1004,"{t}")'
        cell(p, f'I{r}', f'=IF($A{r}="","",{s("In")}+{s("Return")})'); cell(p, f'J{r}', f'=IF($A{r}="","",{s("Out")}+{s("Damaged")})')
        cell(p, f'K{r}', f'=IF($A{r}="","",F{r}+I{r}-J{r}+{s("Correction")})', bold=True); cell(p, f'L{r}', f'=IF($A{r}="","",K{r}*D{r})', INR)
        cell(p, f'M{r}', f'=IF($A{r}="","",IF(K{r}<=0,"Out of stock",IF(K{r}<=G{r},"Reorder","OK")))', align='center')
        cell(p, f'N{r}', f'=IF($A{r}="","",IF(M{r}="OK","",COUNTIF(M${a}:M{r},"Reorder")+COUNTIF(M${a}:M{r},"Out of stock")))')
    tint(p, f'M{a}:M{z}', f'M{a}="Out of stock"', 'F8D7DA', '8A1C28'); tint(p, f'M{a}:M{z}', f'M{a}="Reorder"', 'FFE8B8', '7A4B00'); tint(p, f'M{a}:M{z}', f'M{a}="OK"', 'DDF0E0', '1E6B34')
    m = sheet(wb, 'Movements', 'Stock movements', 'One row each time stock changes. Type a plain number; the type decides if it adds or removes.', [14, 14, 30, 14, 12, 34]); header(m, 4, ['Date', 'SKU', 'Product (fills itself)', 'Type', 'Quantity', 'Note (supplier, order number, reason)'])
    exm = [(D(2026, 12, 1), 'EX-001', 'In', 50, 'EXAMPLE supplier delivery'), (D(2026, 12, 3), 'EX-001', 'Out', 32, 'EXAMPLE online orders'), (D(2026, 12, 4), 'EX-002', 'Out', 9, 'EXAMPLE shop sale'), (D(2026, 12, 6), 'EX-003', 'Out', 60, 'EXAMPLE bulk order'), (D(2026, 12, 8), 'EX-001', 'Return', 2, 'EXAMPLE size issue'), (D(2026, 12, 9), 'EX-004', 'Damaged', 3, 'EXAMPLE packing damage')]
    for i in range(1000):
        r = 5 + i; x = exm[i] if i < len(exm) else (None,) * 5
        cell(m, f'A{r}', x[0], DATE, True); cell(m, f'B{r}', x[1], None, True); cell(m, f'C{r}', f'=IF(B{r}="","",IFERROR(INDEX(Products!$B${a}:$B${z},MATCH(B{r},Products!$A${a}:$A${z},0)),"SKU not in Products"))'); cell(m, f'D{r}', x[2], None, True); cell(m, f'E{r}', x[3], None, True); cell(m, f'F{r}', x[4], None, True)
    pick(m, 'D5:D1004', ['In', 'Out', 'Return', 'Damaged', 'Correction']); d = DataValidation(type='list', formula1=f'Products!$A${a}:$A${z}', allow_blank=True); m.add_data_validation(d); d.add('B5:B1004'); tint(m, 'C5:C1004', 'C5="SKU not in Products"', 'F8D7DA', '8A1C28')
    s = sheet(wb, 'Dashboard', 'Dashboard', 'Everything on this page is calculated.', [14, 18, 14, 18, 14, 18, 14, 18])
    P = lambda c: f'Products!${c}${a}:${c}${z}'
    tiles(s, 4, [('Stock value', f'=SUM({P("L")})', INR), ('Products', f'=COUNTA({P("A")})', '0'), ('To reorder', f'=COUNTIF({P("M")},"Reorder")', '0'), ('Out of stock', f'=COUNTIF({P("M")},"Out of stock")', '0')])
    s['A8'] = 'Reorder list'; s['A8'].font = Font(name=F, size=12, bold=True, color=INK)
    for i, n in enumerate(['SKU', 'Product', 'Stock now', 'Reorder level', 'Order quantity', 'Cost of order (₹)'], 1): c = s.cell(9, i, n); c.font = Font(name=F, size=10, bold=True, color='FFFFFF'); c.fill = HEAD; c.border = line; c.alignment = Alignment(wrap_text=True)
    for k in range(1, 26):
        r = 9 + k; g = lambda c: f'=IFERROR(INDEX({P(c)},MATCH({k},{P("N")},0)),"")'
        for col, c in zip('ABCDE', 'ABKGH'): cell(s, f'{col}{r}', g(c))
        cell(s, f'F{r}', f'=IFERROR(E{r}*INDEX({P("D")},MATCH({k},{P("N")},0)),"")', INR)
    cell(s, 'E35', 'Total', bold=True); cell(s, 'F35', '=SUM(F10:F34)', INR, bold=True)
    wb.move_sheet('Dashboard', -2); wb.save('files/stock-tracker-marketerr.xlsx')

# ---------- 2. orders ----------
def orders():
    wb = Workbook(); readme(wb, 'Order tracker', ['Settings: list your couriers and say after how many days an order counts as late.', 'Orders: one row per order. Pick the status from the list as it moves along.', 'Order value, days open and the late flag work themselves out.', 'Dashboard: orders by status, return rate, COD share, courier results and sales by month.', 'Keep customer data private: share the file only with people who need it.'])
    g = sheet(wb, 'Settings', 'Settings', 'Change the yellow cells.', [34, 18]); cell(g, 'A4', 'Late after this many days', bold=True); cell(g, 'B4', 5, None, True); cell(g, 'A6', 'Couriers', bold=True)
    for i, n in enumerate(['Courier A', 'Courier B', 'Courier C', None, None, None], 7): cell(g, f'A{i}', n, None, True)
    o = sheet(wb, 'Orders', 'Orders', 'One row per order. Columns H, N and O work themselves out.', [13, 14, 20, 26, 9, 12, 12, 13, 12, 14, 18, 13, 13, 10, 10, 26]); header(o, 4, ['Order date', 'Order number', 'Customer', 'Product or SKU', 'Quantity', 'Price each (₹)', 'Shipping charged (₹)', 'Order value (₹)', 'Payment', 'Courier', 'Tracking number', 'Status', 'Closed on', 'Days open', 'Late?', 'Return reason or note'])
    ex = [(D(2026, 11, 18), 'EX-1001', 'EXAMPLE A', 'EX-001', 1, 899, 0, 'COD', 'Courier A', 'EXTRK1', 'Delivered', D(2026, 11, 22), ''), (D(2026, 11, 25), 'EX-1002', 'EXAMPLE B', 'EX-002', 2, 499, 50, 'Prepaid', 'Courier B', 'EXTRK2', 'Delivered', D(2026, 11, 28), ''), (D(2026, 12, 2), 'EX-1003', 'EXAMPLE C', 'EX-003', 1, 349, 50, 'COD', 'Courier A', 'EXTRK3', 'Returned', D(2026, 12, 11), 'EXAMPLE refused at door'), (D(2026, 12, 5), 'EX-1004', 'EXAMPLE D', 'EX-004', 3, 149, 50, 'Prepaid', 'Courier A', 'EXTRK4', 'Delivered', D(2026, 12, 9), ''), (D(2026, 12, 20), 'EX-1005', 'EXAMPLE E', 'EX-001', 1, 899, 0, 'Prepaid', 'Courier C', '', 'Packed', None, '')]
    for i in range(500):
        r = 5 + i; x = ex[i] if i < len(ex) else (None,) * 13
        for col, v, f in zip('ABCDEFGIJKLMP', x, [DATE, None, None, None, None, INR, INR, None, None, None, None, DATE, None]): cell(o, f'{col}{r}', v if v != '' else None, f, True)
        cell(o, f'H{r}', f'=IF(B{r}="","",E{r}*F{r}+G{r})', INR, bold=True); cell(o, f'N{r}', f'=IF(OR(B{r}="",A{r}=""),"",IF(M{r}="",IF(OR(L{r}="Delivered",L{r}="Returned",L{r}="Cancelled"),"",TODAY()-A{r}),M{r}-A{r}))', '0')
        cell(o, f'O{r}', f'=IF(OR(N{r}="",L{r}="Delivered",L{r}="Returned",L{r}="Cancelled"),"",IF(N{r}>Settings!$B$4,"Late",""))', align='center')
    S = ['New', 'Packed', 'Shipped', 'Delivered', 'Returned', 'Cancelled']; pick(o, 'L5:L504', S); pick(o, 'I5:I504', ['Prepaid', 'COD']); d = DataValidation(type='list', formula1='Settings!$A$7:$A$12', allow_blank=True); o.add_data_validation(d); d.add('J5:J504')
    tint(o, 'O5:O504', 'O5="Late"', 'F8D7DA', '8A1C28'); tint(o, 'L5:L504', 'L5="Delivered"', 'DDF0E0', '1E6B34'); tint(o, 'L5:L504', 'L5="Returned"', 'FFE8B8', '7A4B00')
    s = sheet(wb, 'Dashboard', 'Dashboard', 'Everything on this page is calculated.', [18, 14, 18, 14, 18, 14, 18, 14]); C = lambda c: f'Orders!${c}$5:${c}$504'
    tiles(s, 4, [('Delivered sales', f'=SUMIFS({C("H")},{C("L")},"Delivered")', INR), ('Orders', f'=COUNTA({C("B")})', '0'), ('Return rate', f'=IFERROR(COUNTIF({C("L")},"Returned")/(COUNTIF({C("L")},"Returned")+COUNTIF({C("L")},"Delivered")),0)', PCT), ('Late now', f'=COUNTIF({C("O")},"Late")', '0')])
    def table(row, names, rows):
        for i, n in enumerate(names, 1): c = s.cell(row, i, n); c.font = Font(name=F, size=10, bold=True, color='FFFFFF'); c.fill = HEAD; c.border = line
        for k, line_ in enumerate(rows, row + 1):
            for i, (v, f) in enumerate(line_, 1): cell(s, f'{L(i)}{k}', v, f)
    table(8, ['Status', 'Orders', 'Value (₹)'], [[(n, None), (f'=COUNTIF({C("L")},A{9 + i})', '0'), (f'=SUMIFS({C("H")},{C("L")},A{9 + i})', INR)] for i, n in enumerate(S)])
    table(17, ['Courier', 'Orders', 'Delivered', 'Returned', 'Return rate'], [[(f'=IF(Settings!A{7 + i}="","",Settings!A{7 + i})', None), (f'=IF(A{18 + i}="","",COUNTIF({C("J")},A{18 + i}))', '0'), (f'=IF(A{18 + i}="","",COUNTIFS({C("J")},A{18 + i},{C("L")},"Delivered"))', '0'), (f'=IF(A{18 + i}="","",COUNTIFS({C("J")},A{18 + i},{C("L")},"Returned"))', '0'), (f'=IF(A{18 + i}="","",IFERROR(D{18 + i}/(C{18 + i}+D{18 + i}),0))', PCT)] for i in range(6)])
    table(26, ['Payment', 'Orders', 'Returned', 'Return rate'], [[(n, None), (f'=COUNTIF({C("I")},A{27 + i})', '0'), (f'=COUNTIFS({C("I")},A{27 + i},{C("L")},"Returned")', '0'), (f'=IFERROR(C{27 + i}/(C{27 + i}+COUNTIFS({C("I")},A{27 + i},{C("L")},"Delivered")),0)', PCT)] for i, n in enumerate(['COD', 'Prepaid'])])
    table(31, ['Month starting', 'Orders', 'Delivered (₹)'], [[(D(2026, 11, 1) if i == 0 else f'=EDATE(A{31 + i},1)', 'mmm yyyy'), (f'=COUNTIFS({C("A")},">="&A{32 + i},{C("A")},"<"&EDATE(A{32 + i},1))', '0'), (f'=SUMIFS({C("H")},{C("L")},"Delivered",{C("A")},">="&A{32 + i},{C("A")},"<"&EDATE(A{32 + i},1))', INR)] for i in range(12)])
    s['A32'].fill = IN; s['D32'] = 'Type the first month here'; s['D32'].font = Font(name=F, size=9, color='6B645B')
    ch = BarChart(); ch.type = 'bar'; ch.title = 'Orders by status'; ch.add_data(Reference(s, min_col=2, min_row=8, max_row=14), titles_from_data=True); ch.set_categories(Reference(s, min_col=1, min_row=9, max_row=14)); ch.legend = None; ch.roundedCorners = False; ch.title.overlay = False; ch.x_axis.delete = False; ch.y_axis.delete = False; ch.height, ch.width = 7, 13; ch.series[0].graphicalProperties.solidFill = BROWN; s.add_chart(ch, 'E8')
    wb.move_sheet('Dashboard', -2); wb.save('files/order-tracker-marketerr.xlsx')

# ---------- 3. ads ----------
def ads():
    wb = Workbook(); readme(wb, 'Ad profit tracker', ['Margin: enter the price and costs of a typical order. The sheet works out your break-even ROAS.', 'Campaigns: add a row for each campaign and week with spend, orders and sales from Meta or Google Ads.', 'ROAS, cost per order and real profit work themselves out, with a plain verdict.', 'Judge a campaign only after it has enough orders. The minimum is a setting on the Margin sheet.'])
    m = sheet(wb, 'Margin', 'Margin per order', 'Change the yellow cells. Example figures are made up.', [44, 16, 60]); rows = [('Selling price, GST included', 899, INR, 'EXAMPLE'), ('GST rate', .05, PCT, 'EXAMPLE: use the rate for your product'), ('Product cost', 420, INR, 'EXAMPLE'), ('Shipping to the customer', 65, INR, 'EXAMPLE'), ('Packing', 12, INR, 'EXAMPLE'), ('Payment or COD fee', .02, PCT, 'EXAMPLE'), ('Orders returned', .12, PCT, 'EXAMPLE'), ('Return shipping', 65, INR, 'EXAMPLE'), ('Fewest orders before judging', 10, '0', 'Below this the verdict says "Wait"')]
    for i, (n, v, f, t) in enumerate(rows, 4): cell(m, f'A{i}', n); cell(m, f'B{i}', v, f, True); cell(m, f'C{i}', t)
    calc = [('Price without GST', '=B4/(1+B5)', INR), ('Delivered order, before ads', '=B14-B6-B7-B8-B4*B9', INR), ('Returned order', '=-(B7+B8+B11)', INR), ('Average order, before ads', '=(1-B10)*B15+B10*B16', INR), ('Break-even ROAS', '=IF(B17>0,B4/B17,"Every order loses money")', '0.00"x"'), ('Most you can pay per order', '=MAX(0,B17)', INR)]
    for i, (n, v, f) in enumerate(calc, 14): cell(m, f'A{i}', n, bold=i in (17, 18)); cell(m, f'B{i}', v, f, bold=i in (17, 18))
    c = sheet(wb, 'Campaigns', 'Campaigns', 'One row per campaign per week. Columns G to K work themselves out.', [13, 30, 14, 13, 10, 13, 10, 13, 13, 12, 26]); header(c, 4, ['Week starting', 'Campaign', 'Channel', 'Spend (₹)', 'Orders', 'Sales (₹)', 'ROAS', 'Cost per order (₹)', 'Profit after ads (₹)', 'Verdict', 'Note'])
    ex = [(D(2026, 12, 7), 'EXAMPLE Retargeting', 'Meta', 4000, 26, 23374, ''), (D(2026, 12, 7), 'EXAMPLE New customers', 'Meta', 9000, 24, 21576, ''), (D(2026, 12, 14), 'EXAMPLE Brand search', 'Google', 1500, 4, 3596, '')]
    for i in range(300):
        r = 5 + i; x = ex[i] if i < len(ex) else (None,) * 7
        for col, v, f in zip('ABCDEFK', x, [DATE, None, None, INR, '0', INR, None]): cell(c, f'{col}{r}', v if v != '' else None, f, True)
        cell(c, f'G{r}', f'=IF(OR(B{r}="",D{r}=0),"",F{r}/D{r})', '0.00"x"'); cell(c, f'H{r}', f'=IF(OR(B{r}="",E{r}=0),"",D{r}/E{r})', INR); cell(c, f'I{r}', f'=IF(B{r}="","",F{r}/Margin!$B$4*Margin!$B$17-D{r})', INR, bold=True)
        cell(c, f'J{r}', f'=IF(B{r}="","",IF(E{r}<Margin!$B$12,"Wait",IF(I{r}>0,"Keep","Fix or stop")))', align='center')
    pick(c, 'C5:C304', ['Meta', 'Google', 'Marketplace', 'Other']); tint(c, 'J5:J304', 'J5="Keep"', 'DDF0E0', '1E6B34'); tint(c, 'J5:J304', 'J5="Fix or stop"', 'F8D7DA', '8A1C28'); tint(c, 'J5:J304', 'J5="Wait"', 'FFE8B8', '7A4B00')
    s = sheet(wb, 'Dashboard', 'Dashboard', 'Everything on this page is calculated.', [18, 14, 18, 14, 18, 14, 18, 14]); C = lambda k: f'Campaigns!${k}$5:${k}$304'
    tiles(s, 4, [('Ad spend', f'=SUM({C("D")})', INR), ('Sales from ads', f'=SUM({C("F")})', INR), ('ROAS', f'=IFERROR(SUM({C("F")})/SUM({C("D")}),0)', '0.00"x"'), ('Profit after ads', f'=SUM({C("I")})', INR)])
    for i, n in enumerate(['Channel', 'Spend (₹)', 'Orders', 'Sales (₹)', 'ROAS', 'Profit (₹)'], 1): k = s.cell(8, i, n); k.font = Font(name=F, size=10, bold=True, color='FFFFFF'); k.fill = HEAD; k.border = line
    for i, n in enumerate(['Meta', 'Google', 'Marketplace', 'Other'], 9):
        cell(s, f'A{i}', n)
        for col, k, f in (('B', 'D', INR), ('C', 'E', '0'), ('D', 'F', INR), ('F', 'I', INR)): cell(s, f'{col}{i}', f'=SUMIFS({C(k)},{C("C")},A{i})', f)
        cell(s, f'E{i}', f'=IFERROR(D{i}/B{i},0)', '0.00"x"')
    cell(s, 'A14', 'Your break-even ROAS', bold=True); cell(s, 'B14', '=Margin!B18', '0.00"x"', bold=True)
    wb.move_sheet('Dashboard', -2); wb.save('files/ad-profit-tracker-marketerr.xlsx')
stock(); orders(); ads(); print('3 templates written to files/')
