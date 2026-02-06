import { useDispatch, useSelector } from "react-redux";
import { setHeader } from "../store/salesSlice";

export default function HeaderSection() {
  const dispatch = useDispatch();
  const header = useSelector(state => state.sales.header);

  return (
    <fieldset>
      <legend>HEADER</legend>

      <input
        placeholder="Voucher No"
        value={header.vr_no}
        onChange={e => dispatch(setHeader({ vr_no: e.target.value }))}
      />

      <input
        type="date"
        value={header.vr_date}
        onChange={e => dispatch(setHeader({ vr_date: e.target.value }))}
      />

      <input
        placeholder="Account Name"
        value={header.ac_name}
        onChange={e => dispatch(setHeader({ ac_name: e.target.value }))}
      />

      <select
        value={header.status}
        onChange={e => dispatch(setHeader({ status: e.target.value }))}
      >
        <option value="A">Active</option>
        <option value="I">Inactive</option>
      </select>

      <input
        type="number"
        readOnly
        tabIndex={0}
        placeholder="Total Amount"
        value={header.ac_amt}
      />

    </fieldset>
  );
}
