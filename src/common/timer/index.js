import React, { useEffect, useState } from "react";

export default function Timer({ submitMobileNumber, resetCounter, duration }) {
  const [minutes, setMinutes] = useState(0); // Set minutes to 0
  const [seconds, setSeconds] = useState(duration); // Set seconds to the duration

  // Set interval to update the timer
  useEffect(() => {
    let myInterval = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      }
      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(myInterval);
        } else {
          setMinutes(minutes - 1);
          setSeconds(59);
        }
      }
    }, 1000);
    return () => {
      clearInterval(myInterval);
    };
  });

  // Reset the timer
  useEffect(() => {
    setSeconds(60);
  }, [resetCounter]);

  return (
    <span>
      {minutes === 0 && seconds === 0 ? (
        <span
          className="cursor-pointer text-Resend OTP text-[16px] font-normal"
          onClick={() => submitMobileNumber()}
        >
          Resend OTP
        </span>
      ) : (
        <>
          {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
        </>
      )}
    </span>
  );
}
