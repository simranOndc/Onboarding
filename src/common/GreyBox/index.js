import React, { useState } from "react";
import DropDownIcon from "../icons/DropDownIcon";
import FileIcon from "../icons/FileIcon";

const GreyBox = (props) => {
  const { item, setViewResourceLinkModel, userScreen } = props;

  const [showTextData, setShowTextData] = useState(false);

  const handelShowText = () => {
    setShowTextData(true);
  };
  const handelHideText = () => {
    setShowTextData(false);
  };

  const tooltipData = (data) => {
    return (
      <>
        {showTextData ? (
          <>
            <div
              className="list-style"
              dangerouslySetInnerHTML={{
                __html: item.tooltip,
              }}
            />{" "}
            <div onClick={handelHideText}>
              <DropDownIcon
                color="#00AEEF"
                className="rotate-180 cursor-pointer"
              />
            </div>
          </>
        ) : (
          <div className="text-colorGrey text-sm w-full">
            <div
              className="list-style"
              dangerouslySetInnerHTML={{
                __html: item.tooltip.substring(0, 110),
              }}
            />
            {data.length > 110 && (
              <div>
                <div onClick={handelShowText}>
                  ...{" "}
                  <DropDownIcon color="#00AEEF" className="cursor-pointer" />
                </div>
              </div>
            )}
          </div>
        )}
      </>
    );
  };

  const extractText = () => {
    const htmlParser = new DOMParser().parseFromString(
      item.tooltip,
      "text/html"
    );
    const textString = htmlParser.body.textContent;
    return textString;
  };

  return (
    <div
      className={`flex pr-2 ${
        userScreen == "ADMIN"
          ? "w-[47%] min-w-[250px]"
          : "pl-[70px] w-[40%] min-w-[250px]"
      }`}
    >
      <div className="min-w-[250px] max-w-[600px] flex-auto p-10p bg-colorGreyLight rounded-[8px] mb-1">
        {item.tooltip && (
          <div className="mb-10p  overflow-x-hidden overflow-y-auto max-h-[130px] custom-scroll">
            {item.tooltip ? tooltipData(extractText()) : ""}
          </div>
        )}
        <span
          onClick={() => {
            setViewResourceLinkModel({
              status: true,
              data: item,
            });
          }}
          className="text-colorDarkBlue text-sm font-bold flex items-center cursor-pointer "
        >
          <FileIcon /> Related Resources
        </span>
      </div>
    </div>
  );
};

export default GreyBox;
