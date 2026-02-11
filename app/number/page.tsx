"use client";

import { Number } from "@/registry/new-york/better-number/number";
import { useSpring } from "motion/react";
import { useEffect, useState } from "react";

const fontSize = 30;
const padding = 15;
const height = fontSize + padding;

function Digit({ place, value }: { place: number; value: number }) {
  const valueRoundedToPlace = Math.floor(value / place);
  const animatedValue = useSpring(valueRoundedToPlace);

  useEffect(() => {
    animatedValue.set(valueRoundedToPlace);
  }, [animatedValue, valueRoundedToPlace]);

  return (
    <div style={{ height }} className="relative w-[1ch] tabular-nums">
      {[...Array(10).keys()].map((i) => (
        <Number key={i} mv={animatedValue} number={i} />
      ))}
    </div>
  );
}

export default function NumberPage() {
  const [count, setCount] = useState(0);

  const handlePlus = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <button onClick={handlePlus}>+</button>
      <div
        style={{ fontSize }}
        className="flex space-x-3 overflow-hidden rounded bg-white px-2 leading-none text-gray-900"
      >
        <Digit place={10} value={count} />
        <Digit place={1} value={count} />
      </div>
    </div>
  );
}
