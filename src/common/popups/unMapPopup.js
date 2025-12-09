import CloseIcon from "../icons/CloseIcon";
import SubmitBtn from "../submitBtn";

const UnmapPopup = ({ rowList, setChildToParentValue, selectedUser }) => {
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
              Unmap User
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p mb-24p">
            <ul className="border border-orangeColor bg-orangeColor/20 flex p-15p justify-between rounded flex-wrap">
              <li className="text-sm font-bold color-[#484D68] basis-2/4 mb-1 relative pl-3">
                <span className="text-colorGrey font-normal absolute left-0">
                  Role -
                </span>{" "}
                {rowList?.role_name || rowList?.role_title}
              </li>
              <li className="text-sm font-bold color-[#484D68] basis-2/4 mb-1 relative pl-5">
                <span className="text-colorGrey font-normal absolute left-0">
                  Domain -
                </span>{" "}
                {rowList?.category_name || rowList?.category_title}
              </li>
              <li className="text-sm font-bold color-[#484D68] basis-2/4 relative pl-8">
                <span className="text-colorGrey font-normal absolute left-0">
                  Transaction Type -
                </span>{" "}
                {rowList?.transaction_type_name ||
                  rowList?.transaction_type_title}
              </li>
              <li className="text-sm font-bold color-[#484D68] basis-2/4 relative pl-2">
                <span className="text-colorGrey font-normal absolute left-0">
                  API -
                </span>
                {rowList?.api_version_name || rowList?.api_version_title}
              </li>
            </ul>
          </div>
          <p className="px-24p text-center">
            <span>Please assign another SPOC to </span>
            <b>{`"${selectedUser.vertical}"`} </b> <span>vertical, as</span>{" "}
            <b>{`“${selectedUser.name}”`}</b> is the sole SPOC of this vertical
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

export default UnmapPopup;
