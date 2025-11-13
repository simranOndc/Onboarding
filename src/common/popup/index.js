import React, { useEffect } from "react";
import { apiCallPost } from "../../utils/api";
import CloseIcon from "../icons/CloseIcon";
import SubmitBtn from "../submitBtn";

const CommonPopup = ({
  setShowInfo,
  title = "",
  submitBtn = false,
  description = "",
  children,
  descriptionClass = "",
  url = "",
  payload = {},
  callbackFn = () => {},
  btnOne = "Close",
  btnTwo = "Submit",
  className = "md:max-w-[514px]",
}) => {
  // Function to handle closing of popup
  const handleClosePopup = () => {
    setShowInfo(false);
    callbackFn();
  };

  useEffect(() => {
    // Effect to disable scrolling on body when popup is open
    document.body.classList.add("overflow-hidden");
    return () => {
      // Effect to enable scrolling on body when popup is closed
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  // Function to handle form submission
  const saveHandler = async () => {
    handleClosePopup();
    const data = await apiCallPost(url, payload);
    if (data.data.status === "success") {
      callbackFn(data?.data?.data?.message);
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] bg-[#000] bg-opacity-60">
      <div
        className={`max-w-[90%] ${className}  my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full`}
      >
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p">
            <div className="font-bold text-xl text-colorLightBlack">
              {title}
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div
            className={`${descriptionClass} px-24p pt-4p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto`}
          >
            {description || children}
          </div>
          <div className="p-24p pt-20p flex justify-center">
            {submitBtn && (
              <>
                <div className="w-full mx-[10px] md:w-1/2">
                  <SubmitBtn
                    type="button"
                    name={btnOne}
                    className="button-outline w-full"
                    onClickFunc={handleClosePopup}
                  />
                </div>
                {url && (
                  <div className="w-full mx-[10px] md:w-1/2">
                    <SubmitBtn
                      type="button"
                      name={btnTwo}
                      onClickFunc={saveHandler}
                      className="w-full"
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommonPopup;
