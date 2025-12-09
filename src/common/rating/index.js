// import SubmitBtn from "../../common/submitBtn";

import { useEffect, useState } from "react";
import CommonPopup from "../popup";
import TextArea from "../FormsFields/TextArea/TextArea";
import { ToastMessages } from "../ToastMessages";
import EyeShow from "../icons/EyeShow";

const StarRating = ({
  maxStars = 5,
  initialRating = 0,
  initialFeedback = "",
  title = "Rating",
  disable = false,
  url = "",
  id = "",
  getViewFormData = () => {},
  isModalClose = true,
  setRatingValue = () => {},
  ratingValue = 0,
  fontSize = "2rem",
  lineHeight = "auto",
  required = false,
}) => {
  const [rating, setRating] = useState(initialRating);
  const [hover, setHover] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [feedback, setFeedback] = useState(initialFeedback);

  useEffect(() => {
    if (ratingValue == 0) {
      setRating(ratingValue);
    }
  }, [ratingValue]);

  useEffect(() => {
    setRating(initialRating);
    setFeedback(initialFeedback);
  }, [disable]);

  const handleRatingChange = (starValue) => {
    if (!disable) {
      setRating(starValue);
      setRatingValue(starValue);
      setShowModal(isModalClose || true);
    }
  };

  const renderRating = (isModal = false) => {
    return (
      <div
        style={{
          fontSize: fontSize,
          lineHeight: lineHeight === "auto" ? "normal" : lineHeight,
        }}
        className={`${
          disable && isModal && "disable"
        } flex gap-[8px] cursor-pointer`}
      >
        {[...Array(maxStars)].map((_, index) => {
          const starValue = index + 1;
          const isFilled = starValue <= (hover || rating);

          return (
            <span
              key={index}
              className={`transition-all ${
                isFilled ? "text-yellow-500 " : "text-gray-400"
              }`}
              onClick={() => handleRatingChange(starValue)}
              onMouseEnter={() => !disable && setHover(starValue)}
              onMouseLeave={() => !disable && setHover(0)}
            >
              {isFilled ? "★" : "☆"}
            </span>
          );
        })}
      </div>
    );
  };

  const closeAndSubmit = (msg) => {
    if (!disable) {
      setRating(0);
      setFeedback("");
      if (msg) {
        getViewFormData();
        ToastMessages(msg, true, "Success");
      }
    }
  };

  return (
    <>
      <div
        className={`flex ${
          !isModalClose
            ? "flex-col items-start"
            : "md:w-1/2 md:justify-end justify-start items-center"
        }  w-full`}
      >
        <p
          className={`${isModalClose ? "font-bold text-[15px]" : "text-[#333333]"} mt-[8px]`}
        >
          {title}{" "}
          {required ? (
            <span className="text-errorColor font-normal">*</span>
          ) : (
            ""
          )}
        </p>

        {renderRating()}
        {disable && (
          <p
            className={`cursor-pointer font-bold text-colorDarkBlue mt-[8px]`}
            onClick={() => {
              setShowModal(true);
            }}
          >
            <EyeShow color="#00AEEF" />
            View Review
          </p>
        )}
      </div>
      {showModal && isModalClose && (
        <CommonPopup
          title={title}
          setShowInfo={setShowModal}
          descriptionClass="justify-center flex"
          submitBtn={true}
          callbackFn={(msg) => closeAndSubmit(msg)}
          btnTwo={"Submit"}
          btnOne="Cancel"
          btnOneClass="button-outline"
          url={!disable && url}
          payload={{
            rating,
            review: feedback || "",
            grievance_id: id.toString(),
          }}
        >
          <div>
            <div>
              <p className="font-bold">
                How would you rate the support you received for this issue?
              </p>
              {renderRating(true)}
            </div>
            <div className="mt-[20px]">
              <TextArea
                title="feedback"
                placeholder={
                  "Tell us more about what went well or what could be improved?"
                }
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                maxLength={1000}
                disable={disable}
              />
            </div>
          </div>
        </CommonPopup>
      )}
    </>
  );
};

export default StarRating;
