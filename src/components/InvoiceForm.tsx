"use client";

import { useEffect, useRef, useState } from "react";

const GST_RATE = 0.18;
const TDS_RATE = 0.02;
const SERVICES = [
  "Multi-location AI modelling",
  "GMB Management",
  "SEO Services",
  "Social Media Management",
];
const PAYMENT_MODES = ["Cash", "UPI", "Cheque", "Bank Transfer", "Credit Card"];
const RIGHT = { textAlign: "right" } as const;

type Row = { id: number; name: string; total: string };

const amount = (value: string) => parseFloat(value) || 0;
const taxable = (total: number) => total / (1 + GST_RATE);
const rupees = (value: number) => value.toLocaleString("en-IN", { minimumFractionDigits: 2 });
const pad = (value: number) => String(value).padStart(2, "0");

/** Invoice number in the form PM/PI/<month>/<financial year, April to March>. */
function invoiceNumber(today: Date) {
  const startYear = today.getMonth() >= 3 ? today.getFullYear() : today.getFullYear() - 1;
  const short = (year: number) => String(year).slice(-2);
  return `PM/PI/${pad(today.getMonth() + 1)}/${short(startYear)}-${short(startYear + 1)}`;
}

function Editable({ placeholder, children }: { placeholder: string; children?: string }) {
  return (
    <span
      className="editable"
      contentEditable
      suppressContentEditableWarning
      {...{ placeholder }}
    >
      {children}
    </span>
  );
}

export function InvoiceForm() {
  const numberRef = useRef<HTMLSpanElement>(null);
  const dateRef = useRef<HTMLSpanElement>(null);
  const nextId = useRef(2);
  const [rows, setRows] = useState<Row[]>([
    { id: 0, name: SERVICES[0], total: "45000.00" },
    { id: 1, name: SERVICES[1], total: "0.00" },
  ]);
  const [selected, setSelected] = useState("");
  const [custom, setCustom] = useState("");
  const [withTds, setWithTds] = useState(false);

  useEffect(() => {
    // Both fields stay hand-editable, so they are filled once and then left alone.
    const today = new Date();
    if (numberRef.current) numberRef.current.textContent = invoiceNumber(today);
    if (dateRef.current) {
      dateRef.current.textContent = `${pad(today.getDate())}/${pad(today.getMonth() + 1)}/${today.getFullYear()}`;
    }
  }, []);

  const addRow = (name: string) => {
    if (!name) return;
    const id = nextId.current++;
    setRows((list) => [...list, { id, name, total: "0.00" }]);
  };
  const setTotal = (id: number, total: string) =>
    setRows((list) => list.map((row) => (row.id === id ? { ...row, total } : row)));
  const removeRow = (id: number) => setRows((list) => list.filter((row) => row.id !== id));

  const grandTotal = rows.reduce((sum, row) => sum + amount(row.total), 0);
  const totalTaxable = taxable(grandTotal);
  const tds = totalTaxable * TDS_RATE;

  return (
    <div className={withTds ? "invoice" : "invoice tds-inactive"}>
      <div className="title">PROFORMA INVOICE</div>
      <div className="header">
        <table className="header-table">
          <tbody>
            <tr>
              <td className="header-left">
                <img src="/img/logo.png" alt="Promopact Marketing logo" title="Promopact Marketing" style={{ maxWidth: "110px" }} />
                <br />
                <strong>
                  Administrative Office:
                  <br />
                  <i>
                    PROMOPACT MARKETING INDIA PRIVATE LIMITED
                    <br />
                    GST - 07AAPCP3058D1ZC
                    <br />
                  </i>
                </strong>
                912, 9<sup>th</sup> floor, Pearl Omaxe Tower
                <br />
                Netaji Subhash Place
                <br />
                New Delhi - 110034
              </td>
              <td className="header-right">
                <p>
                  <span className="editable" contentEditable ref={numberRef}></span>
                </p>
                <p>
                  <span className="editable" contentEditable ref={dateRef}></span>
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="buyer-info">
        <p>
          <strong>Buyer&apos;s Name:</strong> <Editable placeholder="Enter buyer name">Name</Editable>
        </p>
        <p>
          <strong>Address:</strong>{" "}
          <Editable placeholder="Enter address">New Delhi, 110064</Editable>
        </p>
        <p>
          <strong>State:</strong> <Editable placeholder="Enter state">Delhi</Editable>
        </p>
        <p>
          <strong>GST:</strong> <Editable placeholder="Enter GST number">N/A</Editable>
        </p>
      </div>

      <table className="items-table">
        <thead>
          <tr>
            <th className="description-cell">
              Description of Goods
              <div id="service-controls" style={{ marginTop: "10px", fontWeight: "normal" }}>
                <select
                  id="service-select"
                  style={{ marginRight: "10px" }}
                  value={selected}
                  onChange={(e) => setSelected(e.target.value)}
                >
                  <option value="">-- Select a Service --</option>
                  {SERVICES.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>{" "}
                <button
                  id="add-service-btn"
                  onClick={() => {
                    addRow(selected);
                    setSelected("");
                  }}
                >
                  Add Service
                </button>
                <div style={{ marginTop: "5px" }}>
                  <input
                    type="text"
                    id="custom-service"
                    placeholder="Enter custom service"
                    style={{ width: "200px" }}
                    value={custom}
                    onChange={(e) => setCustom(e.target.value)}
                  />{" "}
                  <button
                    onClick={() => {
                      addRow(custom.trim());
                      setCustom("");
                    }}
                  >
                    Add Custom
                  </button>
                </div>
              </div>
            </th>
            <th>Taxable Amount (Rs)</th>
            <th>GST@18%</th>
            <th>Total Amount (Rs)</th>
          </tr>
        </thead>
        <tbody id="services-body">
          {rows.map((row) => {
            const total = amount(row.total);
            return (
              <tr key={row.id} className="service-row">
                <td>
                  <div className="service-option">
                    • {row.name}{" "}
                    <span className="remove-service" onClick={() => removeRow(row.id)}>
                      ×
                    </span>
                    <div
                      className="service-comment"
                      contentEditable
                      {...{ placeholder: "Add details" }}
                    ></div>
                  </div>
                </td>
                <td style={RIGHT}>
                  <input
                    type="number"
                    className="taxable-input"
                    value={taxable(total).toFixed(2)}
                    readOnly
                    style={{ width: "80px", ...RIGHT, background: "#f0f0f0", border: "none" }}
                  />
                </td>
                <td className="gst-amount" style={RIGHT}>
                  {rupees(total - taxable(total))}
                </td>
                <td style={RIGHT}>
                  <input
                    type="number"
                    className="total-input"
                    value={row.total}
                    onChange={(e) => setTotal(row.id, e.target.value)}
                    style={{ width: "80px", ...RIGHT }}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
        <tbody id="totals-body">
          <tr className="total-row">
            <td>
              <strong>Total Amount</strong>
            </td>
            <td style={RIGHT}>
              <strong id="total-taxable">{rupees(totalTaxable)}</strong>
            </td>
            <td style={RIGHT}>
              <strong id="total-gst">{rupees(grandTotal - totalTaxable)}</strong>
            </td>
            <td style={RIGHT}>
              <strong id="grand-total">{rupees(grandTotal)}</strong>
            </td>
          </tr>
          {withTds && (
            <>
              <tr id="tds-row">
                <td colSpan={3}>
                  <strong>TDS @2%</strong>
                </td>
                <td style={RIGHT}>
                  <strong id="tds-amount">{rupees(tds)}</strong>
                </td>
              </tr>
              <tr id="final-amount-row">
                <td colSpan={3}>
                  <strong>Final Amount After TDS</strong>
                </td>
                <td style={RIGHT}>
                  <strong id="final-amount">{rupees(grandTotal - tds)}</strong>
                </td>
              </tr>
            </>
          )}
        </tbody>
      </table>

      <div id="tds-form" className="tds-form">
        <p>
          <strong>TDS Deduction:</strong>
        </p>
        <select
          id="tds-option"
          value={withTds ? "yes" : "no"}
          onChange={(e) => setWithTds(e.target.value === "yes")}
        >
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>
        <div id="tds-details" style={{ display: withTds ? "block" : "none", marginTop: "10px" }}>
          <p>
            <strong>TAN Number:</strong> <Editable placeholder="Enter TAN number" />
          </p>
          <p>
            <strong>TDS Amount (2% of taxable amount):</strong> <span>{rupees(tds)}</span>
          </p>
        </div>
      </div>

      <table className="bottom-info">
        <tbody>
          <tr>
            <td className="ac-details">
              <p>
                <strong>Mode of Payment: </strong>
                <select className="editable" id="payment-mode">
                  <option value="">-- Select Payment Mode --</option>
                  {PAYMENT_MODES.map((mode) => (
                    <option key={mode}>{mode}</option>
                  ))}
                </select>
              </p>
              <p>
                <strong>Received Amount:</strong>{" "}
                <Editable placeholder="Enter amount">25,000/-</Editable>
              </p>
              <p>
                <strong>Validity of Services:</strong>{" "}
                <Editable placeholder="Enter validity period">
                  1 Year (from the date of service activation)
                </Editable>
              </p>
              <br />
              <p>
                <strong>A/C Details</strong>
              </p>
              <p>
                <strong>Name - PROMOPACT MARKETING INDIA PVT LTD</strong>
              </p>
              <p>
                <strong>A/C NO - 3850612003</strong>
              </p>
              <p>
                <strong>Bank name - Kotak Mahindra Bank</strong>
              </p>
              <p>
                <strong>IFSC CODE - KKBK0000208</strong>
              </p>
            </td>
            <td className="qr-code">
              <img src="/img/img31.jpg" alt="Payment QR Code" title="Payment QR Code" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
