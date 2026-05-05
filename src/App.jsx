import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
  resetCounter,
} from "./features/counter/counterSlice";

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(0);

  return (
    <div className="container mt-5 text-center">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "400px" }}>
        <h2 className="mb-3">Redux Counter</h2>

        <h3 className="mb-3">Count: {count}</h3>

        <div className="d-flex justify-content-center gap-2 mb-3">
          <button
            className="btn btn-success"
            onClick={() => dispatch(increment())}
          >
            +
          </button>

          <button
            className="btn btn-danger"
            onClick={() => dispatch(decrement())}
          >
            -
          </button>

          <button
            className="btn btn-warning"
            onClick={() => dispatch(resetCounter())}
          >
            Reset
          </button>
        </div>

        <input
          type="number"
          className="form-control mb-2"
          value={amount}
          placeholder="Enter Amount"
          onChange={(e) => setAmount(Number(e.target.value))}
        />

        <button
          className="btn btn-primary w-100"
          onClick={() => dispatch(incrementByAmount(amount))}
        >
          Increment by Amount
        </button>
      </div>
    </div>
  );
}

export default App;