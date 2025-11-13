import React from "react";
import CloseIcon from "../../icons/CloseIcon";
import SubmitBtn from "../../submitBtn";

const UnMapInterestPopup = ({
  unMappedData,
  setChildToParentValue,
  selectedUser,
}) => {
  // Function to handle closing of popup
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue();
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[99] flex">
      <div className="rounded-[20px] shadow-lightGrey bg-colorWhite top-0 whitespace-nowrap right-0 transform-none relative max-w-[90%] md:max-w-[663px] m-auto flex items-center max-h-[92%] min-w-[300px] md:min-w-[663px]">
        <div className=" max-h-full overflow-hidden relative flex flex-col w-full outline-0 rounded-lg whitespace-normal">
          <div className="flex justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-12p mt-0 mx-24p mb-24p">
            <div className="font-bold text-xl text-color[#252C32]">
              Unmap Interest
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <p className="px-24p text-center">
            The interest cannot be unmapped because{" "}
            <b>{`"${selectedUser.name}"`} </b> is the only SPOC for{" "}
            <b>{`“${unMappedData.vertical}.”`}</b>
          </p>
          <div className="p-24p flex justify-center">
            <SubmitBtn
              type="button"
              name="Close"
              className="button-outline min-w-[220px]"
              onClickFunc={handleClosePopup}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnMapInterestPopup;
