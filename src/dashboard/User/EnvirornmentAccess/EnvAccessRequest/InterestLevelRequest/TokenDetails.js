import { useEffect } from "react";
import { CopiedContent } from "../../../../../common/copiedContent";
import CloseIcon from "../../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../../common/submitBtn";

import BouncyLoader from "../../../../../common/BouncyLoader";

const TokenDetails = ({
  title = "Token Details",
  copyText = "Copy Token",
  setShowViewPopUp,
  data,
  handleClose = () => {},
  showLoader = false,
}) => {
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setShowViewPopUp(false);
  };

  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  return (
    <>
      <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
        <div className="max-w-[90%] md:max-w-[688px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
          <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
            <div className="pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-12p">
              <div className="flex justify-between ">
                <div className="flex gap-1 font-bold text-xl text-colorLightBlack">
                  {title}
                  <CopiedContent copiedData={data?.jwt} title={copyText} />
                </div>
                <div
                  className="ml-1 md:ml-3 cursor-pointer shrink-0"
                  onClick={() => {
                    handleClosePopup();
                    handleClose();
                  }}
                >
                  <CloseIcon />
                </div>
              </div>
              {data?.comments && (
                <div className="text-[14px]">
                  <span>Valid Till : </span>
                  <span>{data?.comments}</span>
                </div>
              )}
            </div>
            {/* for scroll add this class: overflow-y-auto flex-auto */}

            {!data?.jwt && showLoader ? (
              <BouncyLoader />
            ) : (
              <div className="break-words px-24p pt-14p pb-4p relative overflow-y-auto flex-auto">
                {data?.jwt}
              </div>
            )}

            <div className="p-24p pt-20p flex justify-center">
              <div className="w-full md:w-1/2">
                <SubmitBtn
                  type="button"
                  name="Close"
                  onClickFunc={() => {
                    handleClosePopup();
                    handleClose();
                  }}
                  className="button-outline"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TokenDetails;
