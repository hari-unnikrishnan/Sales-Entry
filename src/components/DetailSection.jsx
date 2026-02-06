import { useDispatch, useSelector } from "react-redux";
import { useRef } from "react";
import {
  addRow,
  updateRow,
  removeRow,
  calculateTotal
} from "../store/salesSlice";

export default function DetailSection() {
  const dispatch = useDispatch();
  const details = useSelector(state => state.sales.details);
  const inputRefs = useRef([]);



  const focusCell = (rowIndex, colIndex) => {
    const index = rowIndex * 5 + colIndex - 1;
    if (inputRefs.current[index]) {
      inputRefs.current[index].focus();
    }
  };

  const handleKeyDown = (e, rowIndex, colIndex) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextRow = rowIndex - 1;
      if (nextRow >= 0) {
        focusCell(nextRow, colIndex);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextRow = rowIndex + 1;
      if (nextRow < details.length) {
        focusCell(nextRow, colIndex);
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextCol = colIndex - 1;
      if (nextCol >= 1) {
        focusCell(rowIndex, nextCol);
      }
    } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
      e.preventDefault();
      const nextCol = colIndex + 1;
      if (nextCol <= 5) {
        focusCell(rowIndex, nextCol);
      } else if (rowIndex < details.length - 1) {
        focusCell(rowIndex + 1, 1);
      } else {
        // Last row, last cell: add new row and focus first cell
        dispatch(addRow());
        setTimeout(() => focusCell(rowIndex + 1, 1), 0);
      }
    }
  };

  return (
    <fieldset>
      <legend>DETAIL</legend>

      <table >
        <thead>
          <tr>
            <th>#</th>
            <th>Item Code</th>
            <th>Item Name</th>
            <th>Description</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Amount</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {details.map((row, i) => (
            <tr key={i}>
              <td>{row.sr_no}</td>

              <td>
                <input
                  ref={el => inputRefs.current[i * 5 + 0] = el}
                  value={row.item_code}
                  onChange={e => {
                    dispatch(updateRow({ index: i, field: "item_code", value: e.target.value }));
                    // Auto-add row if this is the last row and all required fields are filled
                    if (i === details.length - 1 && e.target.value && row.item_name && row.qty > 0 && row.rate > 0) {
                      dispatch(addRow());
                    }
                  }}
                  onKeyDown={e => handleKeyDown(e, i, 1)}
                />
              </td>

              <td>
                <input
                  ref={el => inputRefs.current[i * 5 + 1] = el}
                  value={row.item_name}
                  onChange={e => {
                    dispatch(updateRow({ index: i, field: "item_name", value: e.target.value }));
                    // Auto-add row if this is the last row and all required fields are filled
                    if (i === details.length - 1 && row.item_code && e.target.value && row.qty > 0 && row.rate > 0) {
                      dispatch(addRow());
                    }
                  }}
                  onKeyDown={e => handleKeyDown(e, i, 2)}
                />
              </td>

              <td>
                <input
                  ref={el => inputRefs.current[i * 5 + 2] = el}
                  value={row.description}
                  onChange={e =>
                    dispatch(updateRow({ index: i, field: "description", value: e.target.value }))
                  }
                  onKeyDown={e => handleKeyDown(e, i, 3)}
                />
              </td>

              <td>
                <input
                  ref={el => inputRefs.current[i * 5 + 3] = el}
                  type="number"
                  value={row.qty}
                  onChange={e => {
                    dispatch(updateRow({ index: i, field: "qty", value: Number(e.target.value) }));
                    dispatch(calculateTotal());
                  }}
                  onKeyDown={e => handleKeyDown(e, i, 4)}
                />
              </td>

              <td>
                <input
                  ref={el => inputRefs.current[i * 5 + 4] = el}
                  type="number"
                  value={row.rate}
                  onChange={e => {
                    dispatch(updateRow({ index: i, field: "rate", value: Number(e.target.value) }));
                    dispatch(calculateTotal());
                    // Auto-add row if this is the last row and all required fields are filled
                    if (i === details.length - 1 && row.item_code && row.item_name && row.qty > 0 && Number(e.target.value) > 0) {
                      dispatch(addRow());
                    }
                  }}
                  onKeyDown={e => handleKeyDown(e, i, 5)}
                />
              </td>

              <td>{row.qty * row.rate}</td>

              <td>
                <button className="delete-row" onClick={() => dispatch(removeRow(i))}>X</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="add-row" onClick={() => dispatch(addRow())}>+ Add Row</button>
    </fieldset>
  );
}
