import React from "react";

export default function NoPermission({ permission }) {
  if (permission === "undefined" || permission === undefined) {
    return <></>; // Return nothing if permission is undefined
  }
  return (
    <div className="flex justify-center items-center h-[80vh] text-[28px] align-center">
      Access denied!
    </div>
  );
}
