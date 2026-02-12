"use client";

import { useEffect, useId } from "react";
import { MotionValue } from "motion";
import { motion, useSpring, useTransform } from "motion/react";
import useMeasure from "react-use-measure";

interface BetterNumberProps {
  value: number;
  padStart?: boolean;
}

export function BetterNumber({ value, padStart = false }: BetterNumberProps) {
  const valueDigits = `${padStart && value < 10 ? "0" + value : value}`.split(
    "",
  );
  const valuePlaces = valueDigits.map((_, i) =>
    Math.pow(10, valueDigits.length - i - 1),
  );
  return (
    <div>
      {valueDigits.map((digit, index) => (
        <Digit
          key={`place-${valuePlaces[index]}`}
          place={valuePlaces[index]}
          value={value}
        />
      ))}
    </div>
  );
}

export function Digit({ place, value }: { place: number; value: number }) {
  const [measureRef, { height }] = useMeasure();
  const valueRoundedToPlace = Math.floor(value / place);
  const animatedValue = useSpring(valueRoundedToPlace, {
    bounce: 0,
  });

  useEffect(() => {
    animatedValue.set(valueRoundedToPlace);
  }, [animatedValue, valueRoundedToPlace]);

  return (
    <span
      ref={measureRef}
      className="relative inline-block w-[1ch] overflow-x-visible overflow-y-clip leading-none tabular-nums text-3xl"
    >
      <span className="invisible">0</span>
      {[...Array(10).keys()].map((i) => (
        <Number
          key={i}
          motionValue={animatedValue}
          number={i}
          height={height}
        />
      ))}
    </span>
  );
}

interface NumberProps {
  motionValue: MotionValue;
  number: number;
  height: number;
}

export function Number({ motionValue, number, height }: NumberProps) {
  const uid = useId();
  const y = useTransform(motionValue, (latest) => {
    if (!height) {
      return 0;
    }

    const placeValue = latest % 10;
    const offset = (10 + number - placeValue) % 10;
    let translateY = offset * height;

    if (offset > 5) {
      translateY -= 10 * height;
    }

    return translateY;
  });

  if (!height) {
    return <span className="invisible absolute">{number}</span>;
  }

  return (
    <motion.span
      style={{ y }}
      layoutId={`${uid}-${number}`}
      className="absolute inset-0 flex items-center justify-center"
    >
      {number}
    </motion.span>
  );
}
