import axios from "axios";
import { saveAs } from "file-saver";
import { useEffect, useState } from "react";
import { apiCallPost } from "../../utils/api";
import { getCookie } from "../../utils/cookies";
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
  btnOneClass = "",
  btnTwo = "Submit",
  className = "md:max-w-[514px]",
  aggrementModal = false,
  downloadCSV = false,
}) => {
  const [error, showError] = useState("");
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

  // Down load CSV function when downloadCSV prop will true

  const downloadCSVFun = async () => {
    try {
      const tokenKey = getCookie("token");
      const headers = { Authorization: `Bearer ${tokenKey}` };

      const response = await axios.post(url, payload, {
        responseType: "blob",
        headers,
      });

      if (response?.status === 200) {
        handleClosePopup();
        showError("");
        // Extract filename from Content-Disposition header if available.
        const now = new Date();
        const day = now.getDate().toString().padStart(2, "0");
        const month = now
          .toLocaleString("default", { month: "short" })
          .toLowerCase();
        const year = now.getFullYear();
        const filename = `issue_${day}_${month}_${year}.csv`;

        // Use FileSaver to trigger the download.
        saveAs(response.data, filename);
      }
    } catch (error) {
      if (error.response) {
        showError("No data available");
      }
    }
  };

  // Function to handle form submission
  const saveHandler = async () => {
    if (!downloadCSV) {
      const data = await apiCallPost(url, payload);
      if (data.data.status === "success") {
        callbackFn(data?.data?.data?.message);
        handleClosePopup();
      }
    } else {
      downloadCSVFun();
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[9999] bg-[#000] bg-opacity-60">
      <div
        className={`max-w-[90%] ${className}  my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full`}
      >
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p">
            <div className="font-bold text-xl text-colorLightBlack">
              {title}
            </div>
            {!aggrementModal && (
              <div className="cursor-pointer" onClick={handleClosePopup}>
                <CloseIcon />
              </div>
            )}
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div
            className={`${descriptionClass} px-24p pt-4p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto`}
          >
            {description || children}

            {error && downloadCSV && (
              <div className="px-24p absolute left-[0] pt-[2px] mx-[10px] text-red-600 text-[12px] font-semibold">
                {error}
              </div>
            )}
          </div>

          {submitBtn && (
            <div className="p-24p mt-12p flex flex-col-reverse md:flex-row justify-center flex-wrap md:flex-nowrap gap-[24px]">
              <div className="w-full mx-[10px] md:w-1/2">
                <SubmitBtn
                  type="button"
                  name={btnOne}
                  className={`w-full ${btnOneClass}`}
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommonPopup;
