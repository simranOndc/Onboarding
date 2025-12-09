import { useEffect, useState } from "react";
import CloseIcon from "../../../../common/icons/CloseIcon";
import SubmitBtn from "../../../../common/submitBtn";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import { UserInput } from "./styled";
import DropDownIcon from "../../../../common/icons/DropDownIcon";

const AddAccountManager = ({
  setShowAccount,
  selectedUser,
  getConfigList,
  organisation_Id,
  setIsSuccess,
  setShowMsg,
}) => {
  const [userSearch, setUserSearch] = useState(false);
  const [selectedUserForMap, setSelectedUserForMap] = useState({
    label: "",
    value: "",
  });
  const [meta, setMeta] = useState([]);

  useEffect(() => {
    getMetaData();
  }, []);

  const getMetaData = async () => {
    const payload = {
      organisation_id: organisation_Id?.organisation_id,
    };

    const res = await apiCallPost(
      URLS.ADMIN_ACCOUNT_MANAGER_META,
      payload,
      true,
      false
    );
    if (res.status === 200) {
      setMeta(res?.data?.data.accountManagers);
    }
  };

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setShowAccount(false);
  };

  const searchedData = (data) =>
    data.filter((item) => {
      if (
        item.label
          .toLowerCase()
          .includes(selectedUserForMap.label.toLowerCase()) ||
        item.email
          .toLowerCase()
          .includes(selectedUserForMap.label.toLowerCase())
      ) {
        return true;
      }
    });

  const searchHandler = (e) => {
    setSelectedUserForMap((prevState) => ({
      ...prevState,
      label: e.target.value,
    }));
  };

  const saveHandler = async () => {
    const body = {
      organisation_interest_id: selectedUser?.organisation_interest_id,
      account_manager_id: selectedUserForMap?.value,
    };

    const res = await apiCallPost(
      URLS.ADMIN_ACCOUNT_MANAGER_CONFIG_ADD,
      body,
      true
    );
    if (res.status === 200) {
      await getConfigList();
      setIsSuccess(true);
      setShowMsg(res?.data?.data?.message);
    }

    document.body.classList.remove("overflow-hidden");
    setShowAccount(false);
  };
  return (
    <div className="bg-[#000000] bg-opacity-60 fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] md:max-w-[660px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[12px] mx-24p">
            <div className="font-bold text-base lg:text-xl text-colorLightBlack">
              {selectedUser?.action?.edit_account_manage
                ? "Edit Account Manager"
                : "Add Account Manager"}
            </div>
            <div className="cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-24p pb-4p relative">
            {selectedUser?.action?.edit_account_manage && (
              <div className="p-12p bg-colorGreyLight/40 border border-colorGreyLight text-sm text-colorDarkGrey rounded-[4px] mb-24p">
                Current Account Manager:{" "}
                <span className="font-bold text-colorLightBlack">
                  {selectedUser?.account_manager_name} -{" "}
                  {selectedUser?.account_manager_id}
                </span>
              </div>
            )}

            {userSearch && (
              <span
                onClick={() => {
                  setUserSearch(!userSearch);
                  document.body.classList.remove("overflow-hidden");
                }}
                className="fixed w-full h-full bg-[transparent] top-0 left-0 z-[9]"
              ></span>
            )}
            <div className="relative z-10">
              <UserInput>
                <input
                  type="text"
                  placeholder=""
                  className="cursor-pointer text-sm border border-colorGrey/20 py-[11px] px-12p min-w-[284px] rounded"
                  value={selectedUserForMap.label}
                  onChange={searchHandler}
                  autoFocus={userSearch}
                  onClick={() => {
                    setUserSearch(true);
                  }}
                />
                <span>Select User</span>
                <span
                  className={`${
                    userSearch ? `rotate-180` : ``
                  } absolute right-10p top-10p pointer-events-none`}
                  onClick={() => {
                    setUserSearch(true);
                  }}
                >
                  <DropDownIcon />
                </span>
              </UserInput>
              {userSearch && (
                <div className="border border-colorGrey/20 border-y-1 top-[50px] rounded absolute w-full bg-white z-10 max-h-[194px] overflow-auto">
                  {searchedData(meta).map((item, key) => (
                    <div
                      key={key}
                      className="border border-t-0 border-x-0 border-colorGrey/20 px-12p py-[9px] leading-1 cursor-pointer"
                      onClick={() => {
                        setUserSearch(!userSearch);
                        document.body.classList.remove("overflow-hidden");
                        setSelectedUserForMap({
                          label: item.label,
                          value: item.value,
                        });
                      }}
                    >
                      <div className="text-sm text-colorGrey">
                        {item?.label}
                      </div>
                      <span className="text-sm text-colorDarkGrey">
                        {item?.email}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="p-24p pt-0 grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="button"
              name={
                selectedUser?.action?.edit_account_manage ? "Update" : "Add"
              }
              className={!selectedUserForMap.value && "disable"}
              onClickFunc={saveHandler}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddAccountManager;
