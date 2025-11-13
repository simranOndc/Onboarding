import React from "react";
import CloseIcon from "../../../../common/icons/CloseIcon";
import IntegrationJourneyComply from "./preview/IntegrationJourneyComply";

// Component to display a popup preview with details about a selected user configuration
const PreviewPopup = ({ setChildToParentValue, selectedUser }) => {
  // Function to handle the closing of the popup
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
  };

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="w-[95%] lg:max-w-[1440px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0 pb-20p">
          <div className="flex justify-between pt-24p pb-12p mb-20p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              Preview(ID:{selectedUser?.config_planset_id})
            </div>
            <div className="ml-1 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-4p pb-4p relative overflow-y-auto flex-auto">
            <div className="mb-1 border border-orangeColor bg-orangeColor/20 rounded w-full flex flex-wrap items-center">
              <div className="relative py-10p mx-1">
                <div className="text-sm font-bold text-[#484D68] flex">
                  <span className="text-colorGrey font-normal mr-10p shrink-0">
                    Role:
                  </span>
                  <span className="inline-flex">{selectedUser?.role_name}</span>
                </div>
              </div>
              <div className="relative py-10p mx-1">
                <div className="text-sm font-bold text-[#484D68] flex">
                  <span className="text-colorGrey font-normal mr-10p shrink-0">
                    Domain:
                  </span>
                  <span className="inline-flex">
                    {selectedUser?.category_name}
                  </span>
                </div>
              </div>
              <div className="relative py-10p mx-1">
                <div className="text-sm font-bold text-[#484D68] flex">
                  <span className="text-colorGrey font-normal mr-10p shrink-0">
                    Transaction Type:
                  </span>
                  <span className="inline-flex">
                    {selectedUser?.transaction_name}
                  </span>
                </div>
              </div>
              <div className="relative py-10p mx-1">
                <div className="text-sm font-bold text-[#484D68] flex">
                  <span className="text-colorGrey font-normal mr-10p shrink-0">
                    API:
                  </span>
                  <span className="inline-flex">{selectedUser?.version}</span>
                </div>
              </div>
              {selectedUser?.module && (
                <div className="relative py-10p mx-1 ml-auto">
                  <div className="text-sm font-bold text-[#484D68] flex">
                    <span className="text-colorGrey font-normal mr-10p shrink-0">
                      Type:
                    </span>
                    <span className="inline-flex">{selectedUser?.module}</span>
                  </div>
                </div>
              )}
            </div>
            <IntegrationJourneyComply selectedUser={selectedUser} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewPopup;
