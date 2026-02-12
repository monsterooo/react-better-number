"use client";

import { BetterNumber } from "@/registry/new-york/better-number/better-number";
import { useState } from "react";

export default function NumberPage() {
  const [count, setCount] = useState(8);

  const handlePlus = () => {
    setCount(count + 1);
  };

  const handleMinus = () => {
    setCount(count - 1);
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="bg-gray-800 p-12 rounded-2xl w-[300px] flex flex-row justify-center items-center text-white">
        <button
          onClick={handlePlus}
          className="px-3 py-1 cursor-pointer bg-gray-800 hover:bg-gray-700 rounded transition-all"
        >
          +
        </button>
        <div className="flex space-x-3 overflow-hidden rounded px-2 leading-none ">
          <BetterNumber value={count} padStart />
        </div>
        <button
          onClick={handleMinus}
          className="px-3 py-1 cursor-pointer bg-gray-800 hover:bg-gray-700 rounded transition-all"
        >
          -
        </button>
      </div>
    </div>
  );
}
