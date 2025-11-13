import React, { useState } from "react";
import { apiCallPost } from "../../utils/api";
import { URLS } from "../../utils/endpoints";
import { ToastSucessMsg } from "../ToastMessages";
import ThumpsDownIcon from "../icons/ThumpsDownIcon";
import ThumpsUpIcon from "../icons/ThumpsUpIcon";

const LikeDislike = ({ resource_id, is_useful, getListing = () => {} }) => {
  // State variable for managing success message
  const [showMsg, setShowMsg] = useState("");

  // Function to submit rating
  const submitRating = async (action) => {
    const payload = { resource_id, action };
    const response = await apiCallPost(URLS.NP_RESOURCE_RATING, payload, true);

    if (response?.status === 200 && response?.data?.status === "success") {
      getListing(); // API call to fetch listing data
      setShowMsg("Successfully Submitted"); // Set success message
    }
  };

  return (
    <>
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={true}
          setState={setShowMsg}
        />
      )}
      <div className="cursor-pointer">
        <span className="flex items-center gap-6p">
          <span
            onClick={() => is_useful !== 1 && submitRating(1)}
            className={`flex cursor-pointer w-28p h-28p ${
              is_useful === 1 && "bg-colorGreen rounded-[4px]"
            }`}
          >
            {is_useful === 1 ? (
              <ThumpsUpIcon color="#ffffff" />
            ) : (
              <ThumpsUpIcon />
            )}
          </span>
          <span
            onClick={() => is_useful !== 2 && submitRating(2)}
            className={`flex cursor-pointer w-28p h-28p ${
              is_useful === 2 && "bg-colorRed rounded-[4px]"
            }`}
          >
            {is_useful === 2 ? (
              <ThumpsDownIcon color="#ffffff" />
            ) : (
              <ThumpsDownIcon />
            )}
          </span>
        </span>
      </div>
    </>
  );
};

export default LikeDislike;
