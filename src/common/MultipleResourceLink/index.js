import { useEffect, useState } from "react";
import LikeDislike from "../LikeDislike";
import CloseIcon from "../icons/CloseIcon";
import SubmitBtn from "../submitBtn";
import { apiCallPost } from "../../utils/api";
import BouncyLoader from "../BouncyLoader";

const MultipleResourceLink = ({
  setShowInfo,
  viewResourceLinkModel,
  descriptionClass = "",
  showRatings = false,
  payload,
  URL,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [resourceData, setResourceData] = useState([]);
  useEffect(() => {
    // Fetch initial like/dislike counts from API
    if (showRatings) {
      fetchLikeDislikeCount();
    } else {
      setResourceData(viewResourceLinkModel);
    }
  }, []);

  const fetchLikeDislikeCount = async () => {
    // Replace with real API call
    setIsLoading(true);
    const response = await apiCallPost(URL, payload, true, false);
    setIsLoading(false);
    if (response.status === 200) {
      setResourceData(response?.data?.data || []);
    }
  };
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setShowInfo(false);
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] bg-[#000000] bg-opacity-60">
      <div className="max-w-[90%] lg:max-w-[514px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p">
            <div className="font-bold text-xl text-colorLightBlack">
              {resourceData?.length <= 1 ? "Resource" : "Resources"}
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div
            className={`${descriptionClass} px-24p pt-4p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto`}
          >
            {isLoading ? (
              <BouncyLoader />
            ) : resourceData?.length > 0 ? (
              resourceData?.map((data, index) => {
                return (
                  <div
                    className={` ${
                      showRatings ? "relative pr-[70px] pt-4p pb-4p" : ""
                    } flex py-2p`}
                    key={index}
                  >
                    <span className=" shrink-0 w-[20px] mr-8p">
                      {index + 1}.{" "}
                    </span>
                    <a
                      href={data?.file_path || data?.filepath || data?.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className=" hover:text-colorDarkBlue"
                    >
                      {data?.title || data?.filename}
                    </a>
                    {showRatings && (
                      <div className=" absolute right-0 top-2p">
                        <LikeDislike
                          resource_id={data?.resource_id}
                          is_useful={data?.status}
                          getListing={fetchLikeDislikeCount}
                        />
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <p className="text-center">No Resource Available</p>
            )}
          </div>
          <div className="p-24p pt-20p flex justify-center">
            <div className="w-full mx-[10px] md:w-1/2">
              <SubmitBtn
                type="button"
                name="Close"
                className="button-outline w-full"
                onClickFunc={handleClosePopup}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MultipleResourceLink;
