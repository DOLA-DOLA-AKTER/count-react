import React, { useContext } from "react";
import { CounterContext } from "./CounterProvider";

const Counter = () => {
  const { count, increment, decrement } = useContext(CounterContext);

  return (
      <div className="bg-white flex flex-col items-center p-8 rounded-2xl shadow-xl text-center max-w-sm mx-auto mt-20">
        <h1 className="text-4xl font-bold mb-6 text-black">
          Count: {count}
        </h1>

        <div className="flex gap-4">
          <button onClick={increment} className="px-6 py-3 bg-green-500 text-white text-xl font-bold rounded-lg hover:bg-green-600 transition duration-300 cursor-pointer">
            +
          </button>

          <button onClick={decrement} className="px-6 py-3 bg-red-500 text-white text-xl font-bold rounded-lg hover:bg-red-600 transition duration-300 cursor-pointer">
            -
          </button>
        </div>
      </div>
  );
};

export default Counter;