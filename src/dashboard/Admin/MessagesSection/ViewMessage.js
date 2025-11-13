import moment from "moment";
import React, { useEffect, useState } from "react";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import Breadcrum from "../../../common/breadCrum";
import AttachmentIcon from "../../../common/icons/AttachmentIcon";
import BackArrowIcon from "../../../common/icons/BackArrowIcon";
import CommonPopup from "../../../common/popup";
import ViewMoreLess from "../../../common/viewMoreViewLess";
import { apiCallPost } from "../../../utils/api";
import { getStagingColor } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import MailPopup from "./MailPopup";

const ViewMessage = ({
  backToMainPage,
  detailID,
  refreshHeadCount,
  getInboxData,
}) => {
  let initialState = {
    organisation_id: "",
    subject: "",
    message: "",
    tag: "",
    vertical_type: "",
    userType: [],
    completion_date: "",
    role_id: "",
    category_id: "",
    transaction_type_id: "",
    api_version_id: "",
    attachment: [],
  };

  let initialDropState = {
    organisationData: [],
    verticalData: [],
    userType: [],
    role_id: [],
    category_id: [],
    transaction_type_id: [],
    api_version_id: [],
  };

  const [isMailPopup, setIsMailPopup] = useState(false);
  const [messageDetails, setMessageDetails] = useState({});
  const [showMsg, setShowMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [createDetails, setCreateDetails] = useState(initialState);
  const [dropData, setDropData] = useState(initialDropState);
  const [markCloseConfirm, setMarkCloseConfirm] = useState(false);

  useEffect(() => {
    getMetaData();
  }, [
    createDetails?.organisation_id,
    createDetails?.tag,
    createDetails?.role_id,
    createDetails?.category_id,
    createDetails?.transaction_type_id,
  ]);

  const getMetaData = async () => {
    let payload = {};
    if (createDetails?.organisation_id?.value) {
      payload.organisation_id = createDetails.organisation_id.value;
    }
    if (createDetails.tag) {
      payload.tag = createDetails.tag;
    }
    if (createDetails.role_id.value) {
      payload.role_id = createDetails.role_id.value;
    }
    if (createDetails.category_id.value) {
      payload.category_id = createDetails.category_id.value;
    }
    if (createDetails.transaction_type_id.value) {
      payload.transaction_type_id = createDetails.transaction_type_id.value;
    }
    if (createDetails.api_version_id.value) {
      payload.api_version_id = createDetails.api_version_id.value;
    }

    const response = await apiCallPost(
      URLS.ADMIN_MESSAGES_META,
      payload,
      true,
      false
    );
    if (response?.data?.status === "success") {
      const data = response?.data?.data;
      let _data = { ...data };
      setDropData({
        ...dropData,
        ["organisationData"]: _data?.organisations,
        ["verticalData"]: _data?.vertical_type,
        ["userType"]: _data?.user_type,
        ["role_id"]: _data?.roles,
        ["category_id"]: _data?.categories,
        ["transaction_type_id"]: _data?.transaction_types,
        ["api_version_id"]: _data?.api_versions,
        ["tags"]: _data?.tags,
      });
    }
  };

  const getMessageDeatails = async () => {
    const payload = { organisation_message_id: detailID };
    const response = await apiCallPost(URLS.MESSAGE_DETAILS, payload);
    if (response?.data?.status === "success") {
      setMessageDetails(response?.data?.data);
      await apiCallPost(URLS.MESSAGE_UNREAD, payload);
      refreshHeadCount();
    }
  };
  const callbk = () => {
    getInboxData();
    getMessageDeatails();
  };
  useEffect(() => {
    getMessageDeatails();
  }, [detailID]);

  const handelMailPopup = () => {
    setIsMailPopup(!isMailPopup);
    if (!isMailPopup) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  };
  const handelCloseMsgPopup = () => {
    setMarkCloseConfirm(!markCloseConfirm);
  };
  const setChildToParentValue = (value) => setIsMailPopup(value);

  return (
    <>
      <div className="admin-bg-gray pt-24p pb-2 px-20p lg:ml-[260px] lg:w-[calc(100%-260px)] xl:pr-60p">
        <Breadcrum />
        <div className="font-bold text-xl text-colorLightBlack mb-12p">
          View Message
        </div>

        <div className="rounded-[20px] p-14p md:p-24p border border-solid border-colorLightGrey shadow-grey bg-colorWhite w-full">
          <div className="flex justify-between mb-24p">
            <span
              onClick={() => {
                backToMainPage();
                setMessageDetails({});
                getInboxData();
              }}
              className="cursor-pointer w-24p h-24p inline-block bg-light bg-colorGreyLight text-center leading-18p rounded"
            >
              <BackArrowIcon />
            </span>
            {messageDetails?.closed_at && (
              <div className="flex">
                <div>
                  Closed By:&nbsp;
                  <span className="text-colorLightBlack font-bold">
                    {messageDetails?.closed_by} ,{" "}
                  </span>
                </div>
                <span className="text-colorLightBlack font-bold">
                  {moment(messageDetails?.closed_at).format("DD/MM/YYYY")}{" "}
                  {moment(messageDetails?.closed_at).format("HH:mm")}
                </span>
              </div>
            )}
          </div>
          <div className="mb-24p text-sm text-colorDarkGrey rounded-[4px] px-12p py-10p bg-colorGreyLight/40 border border-colorGreyLight">
            <div className="flex flex-wrap gap-10p">
              <div className="w-full flex gap-12p items-center justify-between">
                <div>
                  <span>Organisation Name:&nbsp;</span>
                  <span className="text-colorLightBlack font-bold">
                    {messageDetails?.organisation_name}
                  </span>
                </div>
                <div>
                  <button
                    className={`${
                      messageDetails?.reply === false ? "disable" : ""
                    } py-[4px] mr-[8px] px-12p text-sm font-bold text-white bg-bgDarkBlue cursor-pointer rounded-[4px]`}
                    onClick={handelMailPopup}
                  >
                    Reply
                  </button>
                  <button
                    className={`${
                      messageDetails?.list?.[0]?.mark_close ? "" : "disable"
                    } py-[4px] px-12p text-sm font-bold border-colorDarkBlue border-[1.5px] text-colorDarkBlue cursor-pointer rounded-[4px]`}
                    onClick={handelCloseMsgPopup}
                  >
                    Mark as Closed
                  </button>
                </div>
              </div>
              <div className="w-full flex gap-12p mr-[0] justify-between">
                <div>
                  <span>ID:&nbsp;</span>
                  <span className="text-colorLightBlack font-bold">
                    {messageDetails?.message_trail_id}
                  </span>
                </div>
                <div>
                  {messageDetails?.completion_date ? (
                    <div>
                      Due Date:{" "}
                      {moment(messageDetails?.completion_date).format(
                        "DD/MM/YYYY"
                      )}
                    </div>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div className="w-full flex gap-12p  items-center justify-between">
                <div>
                  <span>Subject:&nbsp;</span>
                  <span className="text-colorLightBlack font-bold">
                    {messageDetails?.subject}
                  </span>
                </div>
                {messageDetails?.status_text ? (
                  <div className={getStagingColor(messageDetails?.status_text)}>
                    {messageDetails?.status_text}
                  </div>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>

          {(messageDetails?.list || []).map((item, i) => {
            const interest_details = item?.interest_details;
            return (
              <div
                key={i}
                className="mb-24p border border-colorGreyLight rounded-[8px] msg-history"
              >
                <div className="px-12p py-1">
                  {/* pink strip start */}
                  <div className="mb-1 p-12p border border-orangeColor bg-orangeColor/20 rounded w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-1 gap-y-8p">
                      <div className="text-sm font-bold text-[#484D68]">
                        <span className="text-colorGrey font-normal mr-4p shrink-0">
                          Role:
                        </span>
                        {interest_details?.role_name?.[1] ? (
                          <>
                            <span className="inline-flex line-through">
                              {interest_details?.role_name?.[1]}
                            </span>{" "}
                            <BackArrowIcon className="rotate-180" />
                          </>
                        ) : (
                          ""
                        )}
                        <span className="inline-flex">
                          {interest_details?.role_name?.[0]}
                        </span>
                      </div>
                      <div className="text-sm font-bold text-[#484D68]">
                        <span className="text-colorGrey font-normal mr-4p shrink-0">
                          Domain:
                        </span>
                        {interest_details?.category_name?.[1] ? (
                          <>
                            <span className="inline-flex line-through">
                              {interest_details?.category_name?.[1]}
                            </span>{" "}
                            <BackArrowIcon className="rotate-180" />
                          </>
                        ) : (
                          ""
                        )}
                        <span className="inline-flex">
                          {interest_details?.category_name?.[0]}
                        </span>
                      </div>
                      <div className="text-sm font-bold text-[#484D68]">
                        <span className="text-colorGrey font-normal mr-4p shrink-0">
                          Transaction Type:
                        </span>
                        {interest_details?.transaction_type_name?.[1] ? (
                          <>
                            <span className="inline-flex line-through">
                              {interest_details?.transaction_type_name?.[1]}
                            </span>{" "}
                            <BackArrowIcon className="rotate-180" />
                          </>
                        ) : (
                          ""
                        )}
                        <span className="inline-flex">
                          {interest_details?.transaction_type_name?.[0]}
                        </span>
                      </div>
                      <div className="text-sm font-bold text-[#484D68]">
                        <span className="text-colorGrey font-normal mr-4p shrink-0">
                          API:
                        </span>
                        {interest_details?.api_version_name?.[1] ? (
                          <>
                            <span className="inline-flex line-through">
                              {interest_details?.api_version_name?.[1]}
                            </span>{" "}
                            <BackArrowIcon className="rotate-180" />
                          </>
                        ) : (
                          ""
                        )}
                        <span className="inline-flex">
                          {interest_details?.api_version_name?.[0]}
                        </span>
                      </div>
                      <div className="text-sm font-bold text-[#484D68]">
                        <span className="text-colorGrey font-normal mr-4p shrink-0">
                          Vertical:
                        </span>
                        {interest_details?.vertial_name?.[1] ? (
                          <>
                            <span className="inline-flex line-through">
                              {interest_details?.vertial_name?.[1]}
                            </span>{" "}
                            <BackArrowIcon className="rotate-180" />
                          </>
                        ) : (
                          ""
                        )}
                        <span className="inline-flex">
                          {interest_details?.vertial_name?.[0]}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#484D68]">
                          <span className="text-colorGrey font-normal mr-4p shrink-0">
                            Message Type:
                          </span>
                          {interest_details?.message_type?.[1] ? (
                            <>
                              <span className="inline-flex line-through">
                                {interest_details?.message_type?.[1]}
                              </span>{" "}
                              <BackArrowIcon className="rotate-180" />
                            </>
                          ) : (
                            ""
                          )}
                          <span className="inline-flex">
                            {interest_details?.message_type?.[0]}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* pink strip end */}

                  <div className="mb-6p flex items-start text-sm justify-between gap-1">
                    <span className="text-colorLightBlack">
                      <strong>{item?.from}</strong> wrote:
                    </span>
                    <span className="text-colorDarkGrey">
                      {moment(item?.created_at).format("DD/MM/YYYY")}{" "}
                      {moment(item?.created_at).format("HH: mm")}
                    </span>
                  </div>
                  <div className="py-2p">
                    <ViewMoreLess
                      className="text-xs font-bold text-colorDarkBlue inline-block cursor-pointer"
                      html={item?.message}
                      maxChar={300}
                    />
                  </div>

                  {(item?.attachment || []).length >= 1 &&
                    item?.attachment.map((file, i) => {
                      return (
                        <div
                          key={i}
                          className="mt-1 cursor-pointer rounded-[4px] p-10p font-bold text-xs text-colorLightBlack border border-dashed inline-flex items-center md:min-w-[300px]"
                        >
                          <a
                            href={file?.full_url}
                            target="_blank"
                            rel="noreferrer"
                            download={file?.name}
                          >
                            <AttachmentIcon className="mr-10p shrink-0" />
                            {file.name}
                          </a>
                        </div>
                      );
                    })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {isMailPopup && (
        <div className="w-full h-full fixed top-0 left-0 z-[13] bg-black/60"></div>
      )}
      {isMailPopup && (
        <MailPopup
          setChildToParentValue={setChildToParentValue}
          setShowMsg={setShowMsg}
          setIsSuccess={setIsSuccess}
          messageDetails={messageDetails}
          getMessageDeatails={getMessageDeatails}
          setCreateDetails={setCreateDetails}
          createDetails={createDetails}
          dropData={dropData}
          initialState={initialState}
        />
      )}

      {markCloseConfirm && (
        <CommonPopup
          setShowInfo={handelCloseMsgPopup}
          description={"Are you sure you want to close this message?"}
          title={"Mark as Close"}
          descriptionClass={"text-center"}
          submitBtn={true}
          btnOne="NO"
          btnTwo="Yes"
          url={URLS.MESSAGE_MARKED_CLOSE}
          callbackFn={callbk}
          payload={{
            organisation_message_id: messageDetails?.organisation_message_id,
          }}
          handleClosePopup={() => handelCloseMsgPopup()}
        />
      )}
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
          heading="Message sent successfully"
        />
      )}
    </>
  );
};

export default ViewMessage;
