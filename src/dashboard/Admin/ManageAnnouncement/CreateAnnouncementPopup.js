import moment from "moment/moment";
import { useEffect, useState } from "react";
import CheckboxInput from "../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput/index";
import NestedDropdownInput from "../../../common/FormsFields/NestedDropdownInput";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn/index";
import { apiCallPost } from "../../../utils/api";
import { checkValidation } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";
import { initialAnnouncement } from "./constant";

const CreateRequirementPopup = ({
  setChildToParentValue,
  metaData,
  setIsCreateAnnouncementPopup,
  selectedUser,
  setShowMsg = () => {},
  setIsSuccess = () => {},
  setSelectedUser = () => {},
  getListing,
  resetAnnouncement,
}) => {
  const isEdit = selectedUser?.title;
  const [announcementData, setAnnouncementData] = useState(initialAnnouncement);
  const [error, setError] = useState(true);
  const [focusDate, setFocusDate] = useState(new Date());
  const [selectDate, setSelectDate] = useState(selectedUser?.validTill);

  useEffect(() => {
    if (isEdit) {
      let resource_links = [];
      const _role_id = [];
      const _api_version_id = [];
      const _transaction_type_id = [];
      const _category_id = [];
      (selectedUser?.resource_links || []).map((item) =>
        item.value === metaData?.resource.value
          ? resource_links.push({
              label: item?.resources?.label,
              value: item?.resources?.value,
            })
          : ""
      );
      selectedUser?.roles.map((item) =>
        _role_id.push({ label: item.role_name, value: item.role_id })
      );
      selectedUser?.transactionTypes.map((item) =>
        _transaction_type_id.push({
          label: item.name,
          value: item.transaction_type_id,
        })
      );
      selectedUser?.apiVersions.map((item) =>
        _api_version_id.push({
          label: item.version,
          value: item.api_version_id,
        })
      );
      selectedUser?.categories.map((item) =>
        _category_id.push(item.category_id)
      );

      let _selectedUser = {
        ...selectedUser,
        resource: resource_links,
        valid_till: moment(selectedUser.validTill).format("YYYY-MM-DD"),
        status: metaData.status.find(
          (item) => item.value == selectedUser.status
        ),
        user_types: metaData.user_types.find(
          (item) => item.label == selectedUser.UserTypes
        ),
        is_whatsnew: selectedUser.isWhatsnew === 0 ? false : true,
        role_id: _role_id,
        transaction_type_id: _transaction_type_id,
        api_version_id: _api_version_id,
        category_id: _category_id,
      };
      setAnnouncementData(_selectedUser);
      setError(false);
    }
  }, []);

  const checkError = (valType, val, temp) => {
    let err;
    if (
      temp?.title === "" ||
      temp?.valid_till === "" ||
      temp?.user_types === "" ||
      temp?.status === "" ||
      checkValidation(valType, val)
    ) {
      err = true;
    } else {
      err = false;
    }
    return err;
  };

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setChildToParentValue(false);
    setIsCreateAnnouncementPopup(false);
    setSelectedUser({});
    resetAnnouncement();
  };

  const changeHandler = (field, value, valType) => {
    let err = true;
    let _temp = JSON.parse(JSON.stringify(announcementData));
    _temp[field] = value;
    err = checkError(valType, value, _temp);
    setError(err);
    setAnnouncementData(_temp);
  };
  const submitHandler = async () => {
    const _role_id = [];
    const _transaction_type_id = [];
    const _api_version_id = [];
    announcementData.role_id.forEach((item) => _role_id.push(item?.value));
    announcementData.transaction_type_id.forEach((item) =>
      _transaction_type_id.push(item?.value)
    );
    announcementData.api_version_id.forEach((item) =>
      _api_version_id.push(item?.value)
    );
    let resource = [];
    announcementData?.resource?.map((item) => resource.push(item.value));
    const payload = {
      title: announcementData?.title,
      description: announcementData?.description,
      user_types: announcementData?.user_types?.value,
      status: Number(announcementData?.status?.value),
      valid_till: moment(announcementData?.valid_till).format("YYYY-MM-DD"),
      resource_link: resource,
      is_whatsnew: announcementData.is_whatsnew,
      role_id: _role_id,
      category_id: announcementData?.category_id || [],
      transaction_type_id: _transaction_type_id,
      api_version_id: _api_version_id,
    };
    if (isEdit && selectedUser?.announcement_id) {
      payload.announcement_id = selectedUser.announcement_id;
    }
    const url = isEdit ? URLS.ANNOUNCEMENT_UPDATE : URLS?.CREATE_ANNOUNCEMENT;
    const data = await apiCallPost(url, payload, true);
    if (data?.data?.status === "success") {
      setShowMsg(data?.data?.data?.message);
      setIsSuccess(true);
      getListing();
      handleClosePopup();
    }
  };

  return (
    <div className="flex flex-wrap items-center fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] lg:max-w-[980px] my-1 mx-auto flex items-center w-full h-[calc(100%-32px)] min-h-[calc(100%-32px)]">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p mb-20p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-base lg:text-xl text-colorLightBlack">
              {isEdit ? "Update Announcement" : "Create Announcement"}
            </div>
            <div className="ml-3 cursor-pointer" onClick={handleClosePopup}>
              <CloseIcon />
            </div>
          </div>
          <div className="px-24p pt-8p pb-4p relative overflow-y-auto flex-auto">
            <TextInput
              className=""
              label="Title"
              name="Title"
              validationType="name"
              maxLength={500}
              value={announcementData.title}
              onChange={(e) => changeHandler("title", e.target.value, "name")}
              errorMessage="Please enter valid Title"
              required={true}
            />
            <TextInput
              className=""
              label="Description"
              name="description"
              maxLength={500}
              value={announcementData.description}
              onChange={(e) => changeHandler("description", e.target.value)}
            />
            <DropdownInput
              title="User Type"
              name="user_types"
              placeholder="User Type"
              value={announcementData.user_types}
              options={metaData?.user_types}
              required={true}
              className=""
              onChange={(e) => changeHandler("user_types", e, "dropDown")}
              validationType="dropDown"
              validateSelf={true}
              errorMessage="Please select User Type"
            />
            <DropdownInput
              title="Resource Link"
              name="resource"
              placeholder="Resource Link"
              value={announcementData?.resource}
              options={metaData?.resource}
              isMulti={true}
              chips={true}
              onChange={(e) => changeHandler("resource", e)}
              onMenuClose={true}
            />
            {announcementData?.user_types?.value === "0" ? (
              <>
                <DropdownInput
                  title="Role"
                  name="role"
                  placeholder="Role"
                  value={announcementData?.role_id}
                  options={metaData?.rolesMeta}
                  isMulti={true}
                  chips={true}
                  onChange={(e) => changeHandler("role_id", e)}
                  onMenuClose={true}
                />
                <div className="relative">
                  <NestedDropdownInput
                    value={announcementData?.category_id || []}
                    onChange={(e) => changeHandler("category_id", e)}
                    options={metaData?.category_of_products}
                    placeholder={" "}
                    label={"Domain"}
                    errorMessage={""}
                  />
                </div>
                <div className="flex w-full sm:grid sm:grid-cols-2 sm:gap-x-12p">
                  <DropdownInput
                    title="Transaction Type"
                    name="transaction_type_id"
                    placeholder="Transaction Type"
                    value={announcementData?.transaction_type_id}
                    options={metaData?.transactionTypeMeta}
                    isMulti={true}
                    chips={true}
                    onChange={(e) => changeHandler("transaction_type_id", e)}
                    onMenuClose={true}
                  />
                  <DropdownInput
                    title="API Version"
                    name="api_version_id"
                    placeholder="API Versions"
                    value={announcementData?.api_version_id}
                    options={metaData?.ApiVersionMeta}
                    isMulti={true}
                    chips={true}
                    onChange={(e) => changeHandler("api_version_id", e)}
                    onMenuClose={true}
                  />
                </div>
              </>
            ) : (
              ""
            )}

            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <div className="relative webinar">
                <DateInput
                  name="Valid Till"
                  minDate={new Date()}
                  selectedDate={
                    announcementData?.valid_till
                      ? new Date(announcementData?.valid_till)
                      : null
                  }
                  passDateToComponent={(date) => {
                    if (isEdit) {
                      setSelectDate("");
                      setFocusDate(date.getTime() === 0 ? null : date);
                    }
                    setAnnouncementData({
                      ...announcementData,
                      valid_till: date.getTime() === 0 ? null : date,
                    });
                  }}
                  validationType="date"
                  classParent="mb-24p"
                  dateFormat="dd/MM/yyyy"
                  required={true}
                  onFocus={() => {
                    if (isEdit) {
                      setFocusDate(new Date(announcementData?.valid_till));
                      if (
                        new Date(announcementData?.valid_till) <= new Date()
                      ) {
                        setAnnouncementData({
                          ...announcementData,
                          valid_till: new Date(),
                        });
                      }
                    }
                  }}
                  onBlur={() => {
                    if (isEdit) {
                      setAnnouncementData({
                        ...announcementData,
                        valid_till: focusDate,
                      });
                    }
                  }}
                />
                {isEdit &&
                  selectedUser?.validTill &&
                  new Date(announcementData?.valid_till) <= new Date() && (
                    <span className="absolute top-[1px] left-[1px] right-[1px] h-[42px] pointer-events-none pt-[11px] pl-[12px] bg-white">
                      {selectDate
                        ? moment(selectDate).format("DD/MM/yyyy")
                        : announcementData?.valid_till
                        ? moment(announcementData?.valid_till).format(
                            "DD/MM/yyyy"
                          )
                        : ""}
                    </span>
                  )}
              </div>
              <DropdownInput
                title="Status"
                name="status"
                placeholder="Status"
                value={announcementData.status}
                options={metaData?.status}
                required={true}
                className=""
                onChange={(e) => changeHandler("status", e, "dropDown")}
                validationType="dropDown"
                validateSelf={true}
                errorMessage="Please select Status"
              />
            </div>
            <CheckboxInput
              name="abc"
              label="Add in What's New Section"
              checked={announcementData.is_whatsnew}
              onChange={(e) => changeHandler("is_whatsnew", e.target.checked)}
              className="mb-1 text-blue"
              infoIcon={true}
              submitBtn={true}
            />
          </div>

          <div className="p-24p pt-20p grid sm:grid-cols-1 md:grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              onClickFunc={handleClosePopup}
              className="button-outline"
            />
            <SubmitBtn
              type="submit"
              name={isEdit ? "Update Announcement" : "Publish Announcement"}
              onClickFunc={() => submitHandler()}
              className={`${
                error ||
                moment(announcementData.valid_till).isBefore(new Date(), "day")
                  ? "disable"
                  : ""
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRequirementPopup;
