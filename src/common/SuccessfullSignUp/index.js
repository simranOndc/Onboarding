import React from "react";
import { useNavigate } from "react-router-dom";
import ArrowRightAlt from "../icons/ArrowRightAlt";

const SuccessfullSignUp = () => {
  const navigate = useNavigate(); // Get navigate function from react-router-dom
  const handleContinue = () => {
    navigate("/basic-info"); // Redirect to basic-info page
  };
  return (
    <div className="flex flex-wrap items-center h-screen">
      <div className="container">
        <div className="text-center mb-2 md:mb-3">
          <img
            className="w-[80px] md:w-[120px]"
            src="img/check-mark-verified.gif"
            alt=""
          />
        </div>
        <div className="text-md text-center mb-[10px]">
          Thanks for signing up, your account has been created
        </div>
        <div className="text-xl font-bold text-colorDarkBlue text-center mb-3 md:mb-5">
          You may now continue with next steps
        </div>
        <div className="text-center">
          <button
            className="inline-flex items-center p-[4px]"
            onClick={() => handleContinue()}
          >
            Continue&nbsp;{" "}
            <ArrowRightAlt
              color={"rgba(50, 50, 50, 1)"}
              width={20}
              height={20}
            />{" "}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessfullSignUp;
