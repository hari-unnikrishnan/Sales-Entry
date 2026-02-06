import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import HeaderSection from "../components/HeaderSection";
import DetailSection from "../components/DetailSection";
import { saveVoucher } from "../services/api";
import { resetForm } from "../store/salesSlice";

export default function SalesEntry() {
  const { header, details } = useSelector(state => state.sales);
  const dispatch = useDispatch();

  const handleSubmit = async () => {
    const missingFields = [];

    // HEADER validation
    if (!header.vr_no || !header.vr_no.toString().trim()) {
      missingFields.push("Voucher No");
    }

    if (!header.ac_name || !header.ac_name.trim()) {
      missingFields.push("Account Name");
    }

    // DETAIL validation
    if (details.length === 0) {
      missingFields.push("At least one detail row");
    } else {
      details.forEach((row, index) => {
        if (!row.item_code || !row.item_code.trim()) {
          missingFields.push(`Item Code in row ${index + 1}`);
        }
        if (!row.item_name || !row.item_name.trim()) {
          missingFields.push(`Item Name in row ${index + 1}`);
        }
      });
    }

    // ❌ STOP save if validation fails
    if (missingFields.length > 0) {
      alert(
        "Please fill the following fields before saving:\n\n" +
        missingFields.join("\n")
      );
      return;
    }

    // ✅ Build payload
    const payload = {
      header_table: header,
      detail_table: details.map(d => ({
        ...d,
        vr_no: header.vr_no
      }))
    };

    try {
      // ✅ Save API call
      await saveVoucher(payload);

      // ✅ SUCCESS MESSAGE (THIS WILL SHOW)
      alert("Saved Successfully");

      // ✅ Reset form
      dispatch(resetForm());

    } catch (error) {
      console.error(error);
      alert("Error saving voucher. Please try again.");
    }
  };

  // Auto-save when all required fields are filled
  useEffect(() => {
    const isHeaderValid = header.vr_no && header.vr_no.toString().trim() && header.ac_name && header.ac_name.trim();
    const isDetailsValid = details.length > 0 && details.every(row =>
      row.item_code && row.item_code.trim() &&
      row.item_name && row.item_name.trim() &&
      row.qty > 0 &&
      row.rate > 0
    );

    if (isHeaderValid && isDetailsValid) {
      handleSubmit();
    }
  }, [header, details]);

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Print Voucher</title>
          <style>
            body { font-family: Arial, sans-serif; }
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
          </style>
        </head>
        <body>
          <h3>Sales Voucher</h3>
          <p>Voucher No: ${header.vr_no}</p>
          <p>Date: ${header.vr_date}</p>
          <p>Account: ${header.ac_name}</p>
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Qty</th>
                <th>Rate</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              ${details.map(d => `
                <tr>
                  <td>${d.item_name}</td>
                  <td>${d.qty}</td>
                  <td>${d.rate}</td>
                  <td>${d.qty * d.rate}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <h4>Total: ${header.ac_amt}</h4>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };



  return (
    <div className="sales-container">
      <h2>Sales Entry</h2>

      <HeaderSection />
      <DetailSection />

      <div className="action-buttons">
        <button
          type="button"
          className="save"
          onClick={handleSubmit}
        >
          Save
        </button>

        <button
          type="button"
          className="print"
          onClick={handlePrint}
        >
          Print
        </button>
      </div>


    </div>
  );
}
