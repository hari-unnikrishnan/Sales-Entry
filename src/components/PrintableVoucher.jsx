export default function PrintableVoucher({ header, details }) {
  return (
    <div className="print">
      <style>
        {`
          @media print {
            button { display: none; }
          }
        `}
      </style>
      <h3>Sales Voucher</h3>
      <p>Voucher No: {header.vr_no}</p>
      <p>Date: {header.vr_date}</p>
      <p>Account: {header.ac_name}</p>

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
          {details.map(d => (
            <tr key={d.sr_no}>
              <td>{d.item_name}</td>
              <td>{d.qty}</td>
              <td>{d.rate}</td>
              <td>{d.qty * d.rate}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4>Total: {header.ac_amt}</h4>
    </div>
  );
}
