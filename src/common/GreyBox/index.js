import { useState } from "react";
import FolderIcon from "../icons/FolderIcon";
import CommonPopup from "../popup";
import InstructionIcon from "../icons/InstructionIcon";
import SubmitBtn from "../submitBtn";

const GreyBox = (props) => {
  const { item, setViewResourceLinkModel, userScreen } = props;

  // const [showTextData, setShowTextData] = useState(false);
  const [instructions, setInstructions] = useState("");

  // const handelShowText = () => {
  //   setShowTextData(true);
  // };
  // const handelHideText = () => {
  //   setShowTextData(false);
  // };

  const tooltipData = () => {
    return (
      <>
        {/* {showTextData ? (
          <> */}
        <div
          className="list-style"
          dangerouslySetInnerHTML={{
            __html: item.tooltip,
          }}
        />{" "}
        {/* <div onClick={handelHideText}>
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
        )} */}
      </>
    );
  };

  // const extractText = () => {
  //   const htmlParser = new DOMParser().parseFromString(
  //     item.tooltip,
  //     "text/html"
  //   );
  //   const textString = htmlParser.body.textContent;
  //   return textString;
  // };

  return (
    <>
      <div
        className={`flex pr-2 pl-[70px] ${
          userScreen === "ADMIN"
            ? "w-[47%] min-w-[250px]"
            : "w-[40%] min-w-[250px]"
        }`}
      >
        <div className="flex gap-[12px] min-w-[250px] max-w-[600px] flex-auto rounded-[8px]">
          {item?.tooltip && (
            <div className="overflow-x-hidden overflow-y-auto max-h-[130px] custom-scroll">
              <span
                onClick={() => {
                  const tooltipValue = item?.tooltip
                    ? tooltipData()
                    : "No Instructions";
                  setInstructions(tooltipValue);
                }}
                className="bg-white text-sm border py-[5px] px-[11px] rounded gap-0.4 font-bold flex items-center cursor-pointer "
              >
                <InstructionIcon /> Instructions
              </span>
              {/* {item.tooltip ? tooltipData(extractText()) : ""} */}
            </div>
          )}
          <span
            onClick={() => {
              setViewResourceLinkModel({
                status: true,
                data: item,
              });
            }}
            className="bg-white text-sm border py-[5px] px-[11px] rounded gap-0.4 font-bold flex items-center cursor-pointer "
          >
            <FolderIcon /> Resources
          </span>
        </div>
      </div>
      {instructions && (
        <CommonPopup
          setShowInfo={() => setInstructions("")}
          title={"Instructions"}
          submitBtn={false}
          className={"md:max-w-[714px]"}
        >
          <>
            <div>{instructions}</div>
            <div className="my-2 flex justify-center">
              <SubmitBtn
                type="button"
                name="Close"
                className="min-w-8 button-outline"
                onClickFunc={() => setInstructions("")}
              />
            </div>
          </>
        </CommonPopup>
      )}
    </>
  );
};

export default GreyBox;
