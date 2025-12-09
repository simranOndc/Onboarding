import { useEffect, useState } from "react";
import { tailwindClass } from "../tailwindClasses";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import FileUpload from "../../../../common/FormsFields/FileUpload/FileUpload";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import VerifiedSign from "../../../../common/icons/VerifiedSign";
import AttachmentIcon from "../../../../common/icons/AttachmentIcon";
import DownloadIcons from "../../../../common/icons/DownloadIcons";

const AuthorisedSignatoryTabs = ({ selectedData }) => {
  let esigned_response;
  const [tabsData, setTabsData] = useState([]);
  const [authData, setAuthData] = useState([]);

  useEffect(() => {
    getAuthSignData();
  }, [selectedData]);

  // get saved authorised signatories tab data
  const getAuthSignData = async () => {
    let payload = {
      organisation_id: selectedData.organisation_details.organisation_id,
    };
    const res = await apiCallPost(URLS.ADMIN_AUTH_SIGN, payload, true);
    if (res?.data?.status === "success") {
      const authSignList = res?.data?.data;
      // if authorised signatories exist
      setAuthData(authSignList);

      const oldTabsData = [];
      authSignList.map((authSignData, index) => {
        oldTabsData.push({
          id: index + 1,
          signatoryId: authSignData?.organisation_authorised_signatory_id,
          name: `Authorised Signatory ${index + 1}`,
          key: `Authorised Signatory ${index + 1}`,
          selected: index === 0 ? true : false,
          savedTab: true,
          isEsigned: authSignData?.authorisedSignatorySigner?.is_esigned,
          templateChanged: authSignData?.template_changed,
        });
      });
      setTabsData([...oldTabsData]);
    }
  };

  useEffect(() => {
    getAuthSignData();
  }, []);

  const changeTab = (id) => {
    const _tabsData = JSON.parse(JSON.stringify(tabsData));
    const updatedData = _tabsData.map((tab) => {
      if (tab.id === id) {
        return { ...tab, selected: true };
      } else {
        return { ...tab, selected: false };
      }
    });
    setTabsData(updatedData);
  };
  const selectedTab = tabsData?.find((tab) => tab.selected)?.id;

  return (
    <>
      <div className="font-bold text-base text-colorLightBlack mb-12p xs:mb-8p">
        Network Participant Agreement
      </div>

      <div className="mb-24p ">
        <div className="relative flex flex-wrap w-full overflow-x-auto overflow-y-hidden hide-scrollbar mb-1 border border-solid border-colorLightGreyDFDFDF border-x-0 border-t-0">
          <nav className="tabs flex flex-auto gap-8p items-center relative shrink-0  border border-solid border-colorLightGreyDFDFDF border-x-0 border-t-0 sm:border-0">
            {tabsData.map((tab) => {
              return (
                <button
                  key={"tabBtn" + tab?.id}
                  onClick={() => changeTab(tab?.id)}
                  className={`${tab.disable && "disable"} ${
                    tab?.selected
                      ? "active text-colorLightBlack  bg-colorWhite  border border-solid border-colorBlack border-x-0 border-t-0 font-bold"
                      : "text-colorDarkGrey font-normal"
                  } tab text-center p-12p  focus:outline-none text-sm shrink-0 `}
                >
                  {tab?.isEsigned && !tab?.templateChanged && (
                    <span className="mr-5p">
                      {" "}
                      <VerifiedSign />{" "}
                    </span>
                  )}
                  {tab?.name}
                </button>
              );
            })}
          </nav>
        </div>

        {authData.length > 0 ? (
          authData?.map((item, index) => {
            esigned_response =
              item?.authorisedSignatorySigner?.esigned_response
                ?.signing_parties[0];
            return (
              <div
                key={"tab" + index}
                className={`panel-${index + 1} tab-content ${
                  selectedTab === index + 1 ? "active" : ""
                } `}
              >
                <div className="border border-colorGreyLight p-20p rounded-[4px]">
                  <div
                    className={`flex justify-between ${
                      tailwindClass.basicInfoForm_heading
                    } ${"text-colorGrey"}`}
                  >
                    Authorised Signatory {index + 1}
                  </div>

                  <div
                    key={index}
                    className="grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3"
                  >
                    <TextInput
                      label="Name of Authorised Signatory"
                      type="text"
                      name="name"
                      value={item?.name}
                      className={""}
                      required={true}
                      disable={true}
                    />
                    <TextInput
                      label="Email Address"
                      type="text"
                      name="email"
                      value={item?.email}
                      className={""}
                      required={true}
                      disable={true}
                    />
                    <TextInput
                      label="Mobile Number"
                      type="text"
                      name="mobile_number"
                      value={item?.mobile_number}
                      className={""}
                      required={true}
                      disable={true}
                    />
                    <TextInput
                      label="Designation"
                      type="text"
                      name="designation"
                      value={item?.designation}
                      className={""}
                      required={true}
                      disable={true}
                    />
                  </div>
                  <div className="grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                    {item?.board_resolution_document?.[0]?.filename && (
                      <FileUpload
                        accept="application/pdf"
                        id="board_resolution_document"
                        label="Board Resolution/Power of Attorney Proof/DIN Certificate"
                        initialSelectedFile={
                          item?.board_resolution_document || []
                        }
                        formatCriteria=""
                        maxSize={20971520}
                        deleteIcon={false}
                        downloadIcon={true}
                        showHeading={true}
                      />
                    )}
                    {!item?.board_resolution_document?.[0]?.filename && (
                      <FileUpload
                        accept="application/pdf"
                        id="board_resolution_document"
                        label="Board Resolution/Power of Attorney Proof/DIN Certificate"
                        initialSelectedFile={[]}
                        formatCriteria=""
                        maxSize={20971520}
                        deleteIcon={false}
                        downloadIcon={true}
                        showHeading={true}
                        className={"disable"}
                      />
                    )}
                  </div>

                  {item?.authorisedSignatorySigner?.is_esigned && (
                    <div className="flex flex-wrap items-center justify-between bg-lime-700/[10%] gap-[8px] mt-24p rounded-[8px] px-12p py-8p">
                      <div className="grow ">
                        <AttachmentIcon />
                        <span
                          className="ml-6p text-sm font-bold text-green-700 text-ellipsis overflow-hidden whitespace-nowrap"
                          title={"E-Signed NP Agreement"}
                        >
                          E-Signed NP Agreement
                        </span>
                      </div>

                      <span className="text-colorDarkGrey text-xs sm:text-sm grow">
                        Signed by:{" "}
                        {esigned_response?.pki_signature_details?.name
                          ? esigned_response?.pki_signature_details?.name
                          : esigned_response?.identifier}
                        , at{" "}
                        {new Date(
                          item?.authorisedSignatorySigner?.esigned_response?.signing_parties[0]?.updated_at
                        ).toLocaleString("en-IN", {
                          timeStyle: "short",
                          hour12: false,
                          dateStyle: "short",
                        })}
                      </span>

                      <a
                        href={
                          item?.authorisedSignatorySigner?.esigned_document_url
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="grow text-right"
                      >
                        <DownloadIcons />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-[100px] text-colorDarkGrey text-sm">
            No Records Found.
          </div>
        )}
      </div>
    </>
  );
};

export default AuthorisedSignatoryTabs;
