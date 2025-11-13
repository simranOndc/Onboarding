import React from "react";
import CloseIcon from "../icons/CloseIcon";
import SubmitBtn from "../submitBtn";

const ViewRoles = (props) => {
  // Function to handle closing of popup
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    props.setChildToParentValue(false);
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[14] flex">
      <div className="rounded-[20px] shadow-lightGrey bg-colorWhite top-0 whitespace-nowrap right-0 transform-none relative max-w-[90%] md:max-w-[534px] m-auto flex items-center max-h-[92%] min-w-[300px] md:min-w-[514px]">
        <div className=" max-h-full overflow-hidden relative flex flex-col w-full outline-0 rounded-lg whitespace-normal">
          <div className="flex justify-between py-24p border border-t-0 border-x-0 border-colorGrey/[0.12] pb-12p mt-0 mx-24p mb-24p">
            <div className="font-bold text-xl text-color[#252C32]">
              View Role{" "}
              <span className="text-xs text-colorDarkGrey font-normal block">
                Below is the list of your subscribed role(s)
              </span>
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              {" "}
              <CloseIcon />{" "}
            </div>
          </div>

          <div className="px-24p overflow-y-auto relative max-h-[calc(100vh-300px)]">
            {props?.roles?.map((item, key) => (
              <div
                key={key}
                className="text-base mb-1 font-normal text-colorGrey pl-24p relative after:w-5p after:h-5p after:rounded-3xl after:left-[10px] after:top-[9px] after:bg-colorDarkGrey after:absolute"
              >
                {item.role_name}
              </div>
            ))}
          </div>
          <div className="p-24p">
            <SubmitBtn
              type="submit"
              onClickFunc={handleClosePopup}
              name="Close"
              className="button-outline"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewRoles;
