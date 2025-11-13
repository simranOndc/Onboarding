import React, { useState } from "react";
import CloneIcon from "../../../../common/icons/CloneIcon";

export const Copied = ({ copiedData }) => {
  const [copied, setCopied] = useState(false); // to change icon is click or not

  // Function to copy data to clipboard and update icon state
  const copyToClipboard = async () => {
    setCopied(true);
    await navigator.clipboard.writeText(copiedData);
  };

  return (
    <div onClick={copyToClipboard} className={`cursor-pointer `}>
      <CloneIcon color={`${copied ? "#00AEEF" : ""}`} />
    </div>
  );
};
