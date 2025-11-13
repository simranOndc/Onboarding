import React, { useState } from "react";
import CloneIcon from "../icons/CloneIcon";

export const CopiedContent = ({ copiedData, title }) => {
  const [copied, setCopied] = useState(false); // to change icon is click or not

  const copyToClipboard = async () => {
    setCopied(true);

    await navigator.clipboard.writeText(copiedData);
  };

  return (
    <div onClick={copyToClipboard} className={`cursor-pointer `}>
      <CloneIcon color={`${copied ? "#00AEEF" : ""}`} />
      <span
        className={`text-[16px] leading-[24px] ${copied && "text-[#00AEEF]"}`}
      >
        {title}
      </span>
    </div>
  );
};
