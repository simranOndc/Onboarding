import { useContext } from "react";
import { PermissionContext } from "../../context/roleAccessPermissions/accessContext";
import CloseIcon from "../icons/CloseIcon";
import SubmitBtn from "../submitBtn";

const SuccessfullChange = ({ message = "", setStateFunc }) => {
  const getPermissions = useContext(PermissionContext)?.getPermissions;

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setStateFunc();
    getPermissions();
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] bg-[#000000] bg-opacity-60 z-[999]">
      <div className="max-w-[90%] lg:max-w-[514px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p">
            <div className="font-bold text-xl text-colorLightBlack">
              Mobile Number Changed
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <div
            className={`px-24p pt-4p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto`}
          >
            <div className="text-center mb-1 md:mb-2">
              <img
                className="w-[80px] md:w-[120px]"
                src="img/check-mark-verified.gif"
                alt=""
              />
            </div>
            <div className="text-center">{message}</div>
          </div>
          <div className="p-24p pt-20p flex justify-center">
            <div className="w-full mx-[10px] md:w-1/2">
              <SubmitBtn
                type="button"
                name={"Close"}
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

export default SuccessfullChange;
