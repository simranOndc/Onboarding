import moment from "moment/moment";
import { useState } from "react";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput/index";
import FileUpload from "../../../common/FormsFields/FileUpload/FileUpload";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import CloseIcon from "../../../common/icons/CloseIcon";
import SubmitBtn from "../../../common/submitBtn/index";
import { fileCallPost } from "../../../utils/api";
import { emailPattern } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

const CreateOfferPopup = ({
  setIsOpenCreateOffer,
  setShowMsg,
  setIsSuccess,
  getOfferList,
  allFIlterData,
  getConfigData,
  selectedUser,
  editOffer,
  setEditOffer,
}) => {
  const initialOfferDetails = {
    role: editOffer
      ? {
          label: selectedUser?.role,
          value: selectedUser?.role_id,
        }
      : "",
    domain: editOffer
      ? {
          label: selectedUser?.category,
          value: selectedUser?.category_id,
        }
      : "",
    transactionTypes: editOffer
      ? {
          label: selectedUser?.transactionTypes,
          value: selectedUser?.transaction_type_id,
        }
      : "",
    status: editOffer
      ? {
          label: selectedUser?.status_text,
          value: selectedUser?.status.toString(),
        }
      : { label: "Active", value: 1 },
    offerName: editOffer ? selectedUser.offerName : "",
    applicableTo: editOffer
      ? {
          label: selectedUser.applicableto,
          value: selectedUser.applicableToRole,
        }
      : "",
    offerType: editOffer
      ? {
          label: selectedUser.offerType,
          value: selectedUser.offer_type.toString(),
        }
      : "",
    startDate: editOffer ? selectedUser?.startDate : null,
    endDate: editOffer ? selectedUser?.endDate : null,
    name: editOffer ? selectedUser.name : "",
    email: editOffer ? selectedUser.email : "",
    eligibility_conditions: editOffer ? selectedUser.eligibilityCondition : "",
    others_conditions: editOffer ? selectedUser.otherCondition : "",
  };

  const [offerDetails, setOfferDetails] = useState(initialOfferDetails);
  const error = false;
  const changeHandler = (name, value) => {
    let temp = { ...offerDetails, [name]: value };
    if (name === "role") {
      temp.domain = "";
      temp.transactionTypes = "";
    } else if (name === "domain") {
      temp.transactionTypes = "";
    } else if (name === "startDate") {
      temp.endDate = "";
    }
    setOfferDetails(temp);
  };

  const handleClosePopup = () => {
    document.body.classList.remove("overflow-hidden");
    setIsOpenCreateOffer(false);
    if (editOffer) {
      setEditOffer(false);
    }
  };

  const checkErrors = () => {
    let localErr;

    if (
      !offerDetails?.role.label ||
      !offerDetails?.domain.label ||
      !offerDetails?.transactionTypes.label ||
      !offerDetails?.status.label ||
      !offerDetails?.offerName ||
      !offerDetails?.offerType ||
      !offerDetails?.applicableTo.label ||
      !offerDetails?.name ||
      !offerDetails?.startDate ||
      !offerDetails?.endDate ||
      !emailPattern?.test(offerDetails.email)
    ) {
      localErr = true;
    } else {
      localErr = false;
    }
    return localErr;
  };

  const submitHandler = async () => {
    const Err = checkErrors();
    document.body.classList.remove("overflow-hidden");
    if (!Err) {
      const formData = new FormData();
      formData.append("role_id", offerDetails?.role?.value);
      formData.append("category_id", offerDetails?.domain?.value);
      formData.append(
        "transaction_type_id",
        offerDetails?.transactionTypes?.value
      );
      formData.append("status", offerDetails?.status?.value);
      formData.append("offer_name", offerDetails?.offerName);
      formData.append("applicable_to", offerDetails?.applicableTo?.value);
      formData.append("offer_type", offerDetails?.offerType?.value);

      formData.append(
        "start_date",
        moment(offerDetails.startDate).format("YYYY-MM-DD")
      );
      formData.append(
        "end_date",
        moment(offerDetails.endDate).format("YYYY-MM-DD")
      );
      formData.append("name", offerDetails?.name);
      formData.append("email", offerDetails?.email);
      if (offerDetails?.eligibility_conditions) {
        offerDetails?.eligibility_conditions?.forEach((item) => {
          if (item?.size) {
            formData.append("eligilibility_conditions_file", item);
          } else {
            formData.append("eligilibility_conditions_file", item?.path);
          }
        });
      }

      if (offerDetails?.others_conditions) {
        offerDetails?.others_conditions?.forEach((item) => {
          if (item?.size) {
            formData.append("other_conditions_file", item);
          } else {
            formData.append("other_conditions_file", item?.path);
          }
        });
      }
      // when edit
      if (editOffer && selectedUser?.offerId) {
        formData.append("offer_id", selectedUser?.offerId);
      }
      let apiUrl = editOffer ? URLS.OFFER_UPDATE : URLS.OFFER_CREATE;
      const res = await fileCallPost(apiUrl, formData);
      if (res?.status === 200 && res?.data?.status === "success") {
        getOfferList();
        setIsSuccess(true);
        setShowMsg(res.data.data.message);
        setIsOpenCreateOffer(false);
      }
      setEditOffer(false);
      setIsOpenCreateOffer(false);
    }
  };

  const addOneDayToDate = (date) => {
    date.setDate(date.getDate() + 1);
    return date;
  };

  const date = new Date(offerDetails?.startDate);
  const tomorrowDate = addOneDayToDate(date);

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13]">
      <div className="max-w-[90%] lg:max-w-[980px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)]  w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-10p">
            <div className="font-bold text-xl text-colorLightBlack">
              {editOffer ? "Edit Offer" : "Create Offer"}
            </div>
            <div
              className="ml-2 cursor-pointer shrink-0"
              onClick={handleClosePopup}
            >
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div className="px-24p pt-14p pb-4p relative overflow-y-auto flex-auto">
            <div className="sm:grid sm:grid-cols-2 sm:gap-x-12p ">
              <DropdownInput
                title="Role"
                name="role"
                placeholder="Role"
                value={offerDetails?.role}
                options={allFIlterData?.role}
                required
                className=""
                onChange={(selectedOption) => {
                  getConfigData("role", selectedOption);
                  changeHandler("role", selectedOption);
                }}
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select Role"
              />
              <DropdownInput
                title="Domain"
                name="domain"
                placeholder="Domain"
                value={offerDetails?.domain}
                options={allFIlterData?.domain}
                required
                className=""
                onChange={(selectedOption) => {
                  getConfigData("domain", selectedOption);
                  changeHandler("domain", selectedOption);
                }}
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select Domain"
              />

              <DropdownInput
                title="Transaction Type"
                name="transactionTypes"
                placeholder="Transaction Type"
                value={offerDetails?.transactionTypes}
                options={allFIlterData?.transactionTypes}
                required
                className=""
                onChange={(selectedOption) =>
                  changeHandler("transactionTypes", selectedOption)
                }
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select Transaction Type"
              />
              <DropdownInput
                title="Status"
                name="status"
                placeholder="Status"
                value={offerDetails?.status}
                options={allFIlterData?.status}
                required
                className=""
                onChange={(selectedOption) =>
                  changeHandler("status", selectedOption)
                }
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select Status"
              />
              <div className="col-span-2">
                <TextInput
                  type="text"
                  className=""
                  label="Offer Name"
                  name="offerName"
                  validationType="name"
                  value={offerDetails?.offerName}
                  onChange={(e) => changeHandler("offerName", e.target.value)}
                  errorMessage="Please enter valid Offer Name"
                  required={true}
                />
              </div>
              <DropdownInput
                title="Applicable To"
                name="applicableTo"
                placeholder="Applicable To"
                value={offerDetails?.applicableTo}
                options={allFIlterData?.applicableTo}
                required
                className=""
                onChange={(selectedOption) =>
                  changeHandler("applicableTo", selectedOption)
                }
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select Applicable To"
              />
              <DropdownInput
                title="Offer Type"
                name="offerType"
                placeholder="Offer Type"
                value={offerDetails?.offerType}
                options={allFIlterData?.offerType}
                required
                className=""
                onChange={(selectedOption) =>
                  changeHandler("offerType", selectedOption)
                }
                validationType="dropDown"
                validateSelf={true}
                error={error}
                errorMessage="Please select Offer Type"
              />
              <DateInput
                name="Start Date"
                passDateToComponent={(date) => {
                  changeHandler("startDate", date);
                }}
                validationType="date"
                selectedDate={
                  offerDetails?.startDate
                    ? new Date(offerDetails?.startDate)
                    : null
                }
                classParent="mb-24p"
                dateFormat="dd/MM/yyyy"
                minDate={new Date()}
                disabled={false}
                required={true}
                errorMessage="Please select valid start Date"
              />
              <DateInput
                name="End Date"
                validationType="date"
                passDateToComponent={(date) => changeHandler("endDate", date)}
                selectedDate={
                  offerDetails?.endDate ? new Date(offerDetails?.endDate) : null
                }
                classParent="mb-24p"
                dateFormat="dd/MM/yyyy"
                minDate={tomorrowDate}
                disabled={false}
                required={true}
                errorMessage="Please select valid end date"
              />

              <div className="col-span-2 font-bold text-sm text-colorGrey mb-8p">
                Contact Person
              </div>
              <TextInput
                className=""
                label="Name"
                name="name"
                validationType="name"
                value={offerDetails?.name}
                onChange={(e) => changeHandler("name", e.target.value)}
                errorMessage="Please enter valid Name"
                required={true}
              />
              <TextInput
                className=""
                label="Email"
                name="email"
                validationType="email"
                value={offerDetails?.email}
                onChange={(e) => changeHandler("email", e.target.value)}
                errorMessage="Please enter valid Email"
                required={true}
              />

              <div className="mb-24p sm:mb-0">
                <div className="font-bold text-sm text-colorGrey mb-8p">
                  Eligibility Conditions
                </div>
                <FileUpload
                  multiple={true}
                  className="remove-Lable"
                  imageHandler={(data) => {
                    changeHandler("eligibility_conditions", data);
                  }}
                  formatCriteria="PDF, Max size 5 MB"
                  maxFile={5}
                  initialSelectedFile={offerDetails?.eligibility_conditions}
                  maxSize={5242880}
                  accept="application/pdf"
                />
              </div>

              <div>
                <div className="font-bold text-sm text-colorGrey mb-8p">
                  Others Conditions
                </div>
                <FileUpload
                  multiple={true}
                  className="remove-Lable"
                  imageHandler={(data) => {
                    changeHandler("others_conditions", data);
                  }}
                  formatCriteria="PDF, Max size 5 MB"
                  maxFile={5}
                  initialSelectedFile={offerDetails?.others_conditions}
                  maxSize={5242880}
                  accept="application/pdf"
                />
              </div>
            </div>
          </div>

          <div className="p-24p pt-20p grid grid-cols-2 gap-24p">
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline"
              onClickFunc={handleClosePopup}
            />
            <SubmitBtn
              type="submit"
              name={editOffer ? "Update" : "Submit"}
              onClickFunc={() => submitHandler()}
              className={`${checkErrors() && "disable"}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateOfferPopup;
