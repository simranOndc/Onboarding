import moment from "moment";
import React, { useEffect } from "react";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn/index";
import { Copied } from "./Copied";

const View = ({ setShowViewPopUp, selectedUser }) => {
  // Closes the popup and removes the overflow-hidden class from the body
  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setShowViewPopUp(false);
  };

  useEffect(() => {
    // Add overflow-hidden class to the body when component mounts
    document.body.classList.add("overflow-hidden");
    return () => {
      // Remove overflow-hidden class from the body when component unmounts
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  // Prepare the data to be copied
  const copiedData = `Interest ID : ${selectedUser?.reference_id} \n Name : ${
    selectedUser?.created_by_name
  } \n Email Address: ${selectedUser?.email} \n Mobile Number:${
    selectedUser?.mobile
  } \n Domains:${selectedUser?.category_name?.map((list) => {
    return ` ${list?.label} : ${list?.options?.map(
      (option) => option?.label
    )} `;
  })} \n Area Of Operations:${
    Array.isArray(selectedUser?.area_of_operation)
      ? selectedUser?.area_of_operation?.map((item) => {
          return (
            item?.state?.state_name +
            ":" +
            `${item?.cities?.map((citie) => citie?.name)}`
          );
        })
      : selectedUser?.area_of_operation
  } \n Type of Seller :${selectedUser?.type_of_seller} \n Created On:${moment(
    selectedUser?.created_at
  ).format("DD/MM/YYYY")}
`;

  return (
    <>
      <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
        <div className="max-w-[90%] md:max-w-[663px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
          <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
            <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-10p">
              <div className="flex gap-1 font-bold text-xl text-colorLightBlack">
                View Details <Copied copiedData={copiedData} />
              </div>
              <div
                className="ml-1 md:ml-3 cursor-pointer shrink-0"
                onClick={() => handleClosePopup()}
              >
                <CloseIcon />
              </div>
            </div>
            {/* for scroll add this class: overflow-y-auto flex-auto */}
            <div className="px-24p pt-14p pb-4p relative overflow-y-auto flex-auto">
              <div className="border border-colorGreyLight border-b-0 rounded-[4px] overflow-hidden">
                <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                  <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                    Interest ID
                  </label>
                  <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                    {selectedUser?.reference_id}
                  </span>
                </div>
                <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                  <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                    Name
                  </label>
                  <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                    {selectedUser?.created_by_name
                      ? selectedUser?.created_by_name
                      : "-"}
                  </span>
                </div>
                <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                  <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                    Email Address
                  </label>
                  <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                    {selectedUser?.email ? selectedUser?.email : "-"}
                  </span>
                </div>
                <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                  <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                    Mobile Number
                  </label>
                  <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                    {selectedUser?.mobile ? selectedUser?.mobile : "-"}
                  </span>
                </div>
                <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                  <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                    Domains
                  </label>
                  <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                    {selectedUser?.category_name.length > 0
                      ? selectedUser?.category_name?.map((list, index) => {
                          return (
                            <div key={index}>
                              <p> {list?.label}</p>
                              <ul className=" list-disc ml-1">
                                {list?.options?.map((option, index) => (
                                  <li key={index}>{option?.label}</li>
                                ))}
                              </ul>
                            </div>
                          );
                        })
                      : " -"}
                  </span>
                </div>
                <div className="flex border border-colorGreyLight border-x-0 border-t-0 p-12p">
                  <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                    Area Of Operations
                  </label>
                  <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                    {selectedUser?.area_of_operation.length > 0 &&
                    Array.isArray(selectedUser?.area_of_operation)
                      ? selectedUser?.area_of_operation.map((item, index) => {
                          return (
                            <div key={index}>
                              <p>{item?.state?.state_name}</p>
                              <ul className="list-disc ml-1">
                                {item?.cities?.map((citie, index) => (
                                  <li key={index}>{citie?.name}</li>
                                ))}
                              </ul>
                            </div>
                          );
                        })
                      : selectedUser?.area_of_operation || "-"}
                  </span>
                </div>
                <div className="flex border border-colorGreyLight border-x-0 border-t-0 p-12p">
                  <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                    Type of Seller
                  </label>
                  <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                    {selectedUser?.type_of_seller
                      ? selectedUser?.type_of_seller
                      : "-"}
                  </span>
                </div>
                <div className="flex border border-colorGreyLight border-t-0 border-x-0 p-12p">
                  <label className="text-colorDarkGrey text-sm font-normal basis-1/2 lg:basis-[310px] lg:min-w-[310px] leading-[27px]">
                    Created On
                  </label>
                  <span className="text-colorLightBlack text-sm font-normal leading-[27px] basis-1/2 lg:basis-auto text-right md:text-left">
                    {selectedUser?.created_at
                      ? moment(selectedUser?.created_at).format("DD/MM/YYYY")
                      : "-"}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-24p pt-20p flex justify-center">
              <div className="w-full md:w-1/2">
                <SubmitBtn
                  type="button"
                  name="Close"
                  onClickFunc={() => handleClosePopup()}
                  className="button-outline"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default View;
