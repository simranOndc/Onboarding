import moment from "moment";
import { useEffect, useState } from "react";
import CheckboxInput from "../../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DateInput from "../../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../../common/FormsFields/FileUpload/FileUpload";
import NestedDropdownInput from "../../../../common/FormsFields/NestedDropdownInput";
import TextInput from "../../../../common/FormsFields/TextInput/TextInput";
import InfoIcon from "../../../../common/icons/InfoIcon";
import { apiCallPost } from "../../../../utils/api";
import { INDIAN_COUNTRY_CODE, isEmpty } from "../../../../utils/common";
import { URLS } from "../../../../utils/endpoints";
import { tailwindClass } from "../tailwindClasses";

const BasicInfoDetails = ({ selectedData }) => {
  const [storeBasicDetails, setStoreBasicDetails] = useState({});
  const [storeDropValue, setStoreDropValue] = useState({});
  const [stateData, setStateData] = useState([]);
  const [cityData, setCityData] = useState([]);
  const [tempAddress, setTempAddress] = useState([]);

  useEffect(() => {
    let _addressData = [];
    storeBasicDetails?.addresses?.forEach(async (item) => {
      let _tempAddress = {};
      _tempAddress.address = item.address;
      _tempAddress.pin_code = item.pin_code;
      _tempAddress.town = item.town;
      _tempAddress.city = item.city;
      _tempAddress.country_id = item.country_id;
      let _stateData = await getStates(item.country_id);
      _tempAddress.stateValue = _stateData?.find(
        (xItem) => xItem.value == item.state_id
      );
      _addressData.push(_tempAddress);
    });
    setTempAddress(_addressData);
  }, [storeBasicDetails?.addresses]);

  useEffect(() => {
    if (!isEmpty(storeBasicDetails?.operation_states)) {
      getCities(storeBasicDetails?.operation_states);
    }
  }, [storeBasicDetails?.operation_states]);

  const getStates = async (country_id) => {
    const payload = {
      countryId: country_id || INDIAN_COUNTRY_CODE,
    };
    const data = await apiCallPost(URLS.POST_STATE_LISTING, payload, true);
    if (data.data.status === "success") {
      setStateData(data.data.data);
      return data.data.data;
    }
  };

  const getCities = async (state_id) => {
    const payload = {
      stateId: state_id,
    };
    const data = await apiCallPost(URLS.POST_CITIES_LIST, payload, true);
    if (data.data.status === "success") {
      setCityData(data.data.data);
    }
  };

  useEffect(() => {
    getField();
  }, [selectedData]);

  const getField = async () => {
    let payload = {
      organisation_id: selectedData.organisation_details.organisation_id,
    };
    getBasicFieldsJSON(payload);
    getProfileBasicInfoData();
  };

  const getBasicFieldsJSON = async (payload) => {
    const Basic_dropdown_response = await apiCallPost(
      URLS.ADMIN_PROFILE_BASIC_INFO_DROPDOWN,
      payload,
      true
    );
    if (Basic_dropdown_response?.data?.status === "success") {
      let data = Basic_dropdown_response.data.data;
      setStoreDropValue(data);
    }
  };

  const getProfileBasicInfoData = async () => {
    let payload = {
      organisation_id: selectedData.organisation_details.organisation_id,
    };
    const data = await apiCallPost(
      URLS.ADMIN_BASIC_PROFILE_INFO,
      payload,
      true
    );
    if (data?.data?.status === "success") {
      setStoreBasicDetails(data.data.data);
    }
  };

  return (
    <div>
      <div
        className={`flex justify-between ${tailwindClass.basicInfoForm_heading} text-sm text-colorGrey`}
      >
        Organization Details
      </div>
      <div
        className={` grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3`}
      >
        <TextInput
          label="Organization Name"
          type="text"
          name={"organisation_name"}
          value={storeBasicDetails?.organisation_name}
          required={true}
          disable={true}
        />
        <TextInput
          label="Legal Entity Name"
          type="text"
          name="Legal Entity Name"
          value={storeBasicDetails?.entity_name}
          disable={true}
          required={false}
        />
        <TextInput
          required={true}
          label="Website Url"
          type="text"
          name="website_url"
          value={storeBasicDetails?.website_url}
          disable={true}
        />
        <div className="w-full mb-24p">
          <DateInput
            name="Year of Incorporation"
            selectedDate={
              storeBasicDetails?.year_of_incorporation
                ? moment(
                    storeBasicDetails?.year_of_incorporation?.toString()
                  ).toDate()
                : ""
            }
            classParent=""
            showYearPicker={true}
            dateFormat="yyyy"
            disabled={true}
            required={true}
          />
        </div>
        <div className="relative">
          <DropdownInput
            title="Number of Employees"
            required={false}
            value={storeDropValue?.employee_count_ranges?.find(
              (xItem) => xItem.value === storeBasicDetails?.employee_count_range
            )}
            isDisabled={true}
            placeholder={" "}
            label={"Number of Employees"}
          />
        </div>
        <div className="relative">
          <DropdownInput
            title="Turnover of Organization"
            required={true}
            value={storeDropValue?.turnover_of_organisation?.find(
              (xItem) => xItem.value === storeBasicDetails?.turnover
            )}
            isDisabled={true}
            placeholder={" "}
            label={"Turnover of Organization"}
          />
        </div>
        <div className="relative">
          <DropdownInput
            title="Nature of Organization"
            required={true}
            value={storeDropValue?.nature_of_organisation?.find(
              (xItem) =>
                xItem.value === storeBasicDetails?.nature_of_organisation
            )}
            isDisabled={true}
            placeholder={" "}
            label="Nature of Organization"
          />
        </div>
        <div className="relative">
          <DropdownInput
            title="Sector of Organization"
            required={true}
            value={storeDropValue?.sector_of_organisation?.find(
              (xItem) =>
                xItem.value === storeBasicDetails?.sector_of_organisation
            )}
            isDisabled={true}
            placeholder={" "}
            label="Sector of Organization"
          />
        </div>
        <div className="relative">
          <DropdownInput
            title="Status of product/application"
            required={true}
            value={storeDropValue?.status_of_product?.find(
              (xItem) => +xItem.value === storeBasicDetails?.status_of_product
            )}
            isDisabled={true}
            placeholder={" "}
            label="Status of product/application"
          />
        </div>
        <div className="mt-10p mb-20p">
          <CheckboxInput
            className="flex text-base text-colorDarkGrey font-bold"
            name="is_pan_state_city"
            label="All States/Cities"
            disabled={true}
            checked={storeBasicDetails?.all_states_cities}
          />
        </div>
        <div className="relative">
          <DropdownInput
            title="Area of Operations (State)"
            required={false}
            value={stateData?.filter((xItem) => {
              return storeBasicDetails?.operation_states?.find(
                (item) => xItem.value == item
              );
            })}
            options={stateData}
            isDisabled={true}
            placeholder={" "}
            label="Area of Operations (State)"
            isMulti={true}
            chips={true}
          />
        </div>
        <div className="relative">
          <DropdownInput
            title="Area of Operations (City)"
            required={false}
            value={cityData?.filter((xItem) => {
              return storeBasicDetails?.operation_cities?.find(
                (item) => xItem.value == item
              );
            })}
            options={cityData}
            isDisabled={true}
            placeholder={" "}
            label="Area of Operations (City)"
            isMulti={true}
            chips={true}
          />
        </div>
        <div className="relative sm:col-span-2 xl:col-span-3">
          <NestedDropdownInput
            required={true}
            value={storeBasicDetails?.product_category_id || []}
            options={storeDropValue?.category_of_products}
            disable={true}
            placeholder={" "}
            label="Domain of Products or Services"
          />
        </div>
      </div>
      {tempAddress?.map((item, index) => {
        return (
          <>
            <div
              key={index}
              className={`flex justify-between ${tailwindClass.basicInfoForm_heading} text-sm text-colorGrey `}
            >
              Registered Address {tempAddress?.length > 1 ? index + 1 : ""}
            </div>
            <div
              className={` grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3`}
            >
              <TextInput
                required={index > 0 ? false : true}
                label="Building/Street/Area"
                type="text"
                name="address"
                value={item?.address}
                disable={true}
              />
              <TextInput
                required={index > 0 ? false : true}
                label="Locality/Town"
                type="text"
                name="town"
                value={item?.town}
                disable={true}
              />
              <TextInput
                required={index > 0 ? false : true}
                label="City/District"
                type="text"
                name="city"
                value={item?.city}
                disable={true}
              />
              <TextInput
                required={index > 0 ? false : true}
                label="Pin Code"
                type="text"
                name="pan_code"
                value={item?.pin_code}
                disable={true}
              />
              <div className="relative">
                <DropdownInput
                  title="State"
                  required={index > 0 ? false : true}
                  value={item?.stateValue}
                  options={stateData}
                  isDisabled={true}
                  label="State"
                />
              </div>
              <div className="relative">
                <DropdownInput
                  title="Country"
                  required={index > 0 ? false : true}
                  value={storeDropValue?.countries?.find(
                    (xItem) => xItem?.value === item?.country_id
                  )}
                  options={storeDropValue?.countries}
                  isDisabled={true}
                  placeholder={" "}
                  label="Country"
                />
              </div>
            </div>
          </>
        );
      })}
      <div
        className={`flex justify-between ${tailwindClass.basicInfoForm_heading} text-sm text-colorGrey`}
      >
        Details of Founder / CEO
      </div>
      <div
        className={` grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3`}
      >
        <TextInput
          required={false}
          label="First Name of Founder/CEO"
          type="text"
          name="first_name"
          value={storeBasicDetails?.founder_first_name}
          disable={true}
        />
        <TextInput
          required={false}
          label="Last Name of Founder/CEO"
          type="text"
          name="last_name"
          value={storeBasicDetails?.founder_last_name}
          disable={true}
        />
        <TextInput
          required={false}
          label="Email of Founder/CEO"
          type="text"
          name="email_ceo"
          value={storeBasicDetails?.founder_email}
          disable={true}
        />
      </div>
      <div
        className={`flex justify-between ${tailwindClass.basicInfoForm_heading} text-sm text-colorGrey`}
      >
        KYC Details
      </div>
      <div
        className={` grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3`}
      >
        <TextInput
          required={true}
          label="PAN"
          type="text"
          name="pan_number"
          value={storeBasicDetails?.pan_number}
          disable={true}
          verified={true}
          showVerifyBtn={storeBasicDetails?.pan_verified}
          disableVerify={true}
        />
        <TextInput
          required={false}
          label="Name as per PAN"
          type="text"
          name="pan_name"
          value={storeBasicDetails?.pan_name}
          disable={true}
        />
      </div>
      {storeBasicDetails?.gst?.map((item, index) => {
        return (
          <>
            <div
              key={index}
              className={`flex justify-between ${tailwindClass.basicInfoForm_heading} text-sm text-colorGrey`}
            >
              GST Details {storeBasicDetails?.gst?.length > 1 ? index + 1 : ""}
            </div>
            <div
              className={` grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3`}
            >
              <TextInput
                required={false}
                label={`GSTIN-${index + 1}`}
                type="text"
                name="gstin"
                value={item?.gst_number}
                disable={true}
                verified={true}
                showVerifyBtn={item?.gst_verified}
                disableVerify={true}
              />
              <TextInput
                required={false}
                label="Name as per GSTIN"
                type="text"
                name="gstin_name"
                value={item?.gst_name}
                disable={true}
              />
              <TextInput
                required={false}
                label="Verified GSTIN Address"
                type="text"
                name={"gst_address"}
                value={item?.gst_address}
                disable={true}
                className="sm:col-span-2 xl:col-span-3"
              />
            </div>
          </>
        );
      })}
      <div
        className={`flex justify-between ${tailwindClass.basicInfoForm_heading} text-sm text-colorGrey`}
      >
        Certificate of Incorporation
      </div>
      <div
        className={` grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3`}
      >
        <TextInput
          required={false}
          label="CIN Id"
          type="text"
          name="cin_id"
          value={storeBasicDetails?.cinid}
          disable={true}
        />
        {storeBasicDetails?.certificate_of_incorporation_document?.[0]
          ?.filename && (
          <div>
            {" "}
            <FileUpload
              accept="application/pdf"
              id="certificate_of_incorporation_document"
              label=""
              initialSelectedFile={
                storeBasicDetails?.certificate_of_incorporation_document || []
              }
              formatCriteria=""
              maxSize={20971520}
              defaultIcon={true}
              deleteIcon={false}
              downloadIcon={true}
              showHeading={false}
            />
          </div>
        )}
        {!storeBasicDetails?.certificate_of_incorporation_document?.[0]
          ?.filename && (
          <div>
            {" "}
            <FileUpload
              accept="application/pdf"
              id="demo_doc"
              label=""
              initialSelectedFile={[]}
              formatCriteria=""
              maxSize={20971520}
              className="disable"
              defaultIcon={true}
              showHeading={false}
            />
          </div>
        )}
      </div>
      <div
        className={`flex justify-between ${tailwindClass.basicInfoForm_heading} text-sm text-colorGrey`}
      >
        UDHYAM Reg Number
      </div>
      <div
        className={` grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3`}
      >
        <TextInput
          required={false}
          label="Udhyam Number"
          type="text"
          name="udhyam_number"
          value={storeBasicDetails?.udhyam_number}
          disable={true}
        />
        {storeBasicDetails?.udhyam_registration_document?.[0]?.filename && (
          <FileUpload
            accept="application/pdf"
            id="udhyam_certificate"
            label=""
            initialSelectedFile={
              storeBasicDetails?.udhyam_registration_document || []
            }
            formatCriteria=""
            maxSize={20971520}
            deleteIcon={false}
            downloadIcon={true}
            showHeading={false}
          />
        )}
        {!storeBasicDetails?.udhyam_registration_document?.[0]?.filename && (
          <FileUpload
            accept="application/pdf"
            id="udhyam_certificate"
            label=""
            initialSelectedFile={[]}
            formatCriteria=""
            maxSize={20971520}
            className="disable"
            deleteIcon={false}
            downloadIcon={true}
            showHeading={false}
          />
        )}
      </div>
      <div
        className={`flex justify-between ${tailwindClass.basicInfoForm_heading} text-sm text-colorGrey`}
      >
        DUNS Number
      </div>
      <div
        className={`grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3`}
      >
        <TextInput
          required={false}
          label="DUNS Number"
          type="text"
          name="duns_number"
          value={storeBasicDetails?.duns_number}
          disable={true}
        />
      </div>
      <div
        className={`mb-[14px] ${tailwindClass.basicInfoForm_heading} text-sm text-colorGrey`}
      >
        Documents required for KYC of Participant
      </div>
      <div className="mb-[14px]">
        <span className="mr-[5px]">
          <InfoIcon width={18} height={18} />
        </span>
        <span className="text-sm">
          Please refer to the attached{" "}
          <a
            href="/pdf/guidance_doc_ONDC_NP_uploading_KYC_doc.pdf"
            download
            className="cursor-pointer text-[#1C75BC]"
          >
            Guidance document
          </a>
        </span>
      </div>
      {storeBasicDetails?.kyc_attachment_1?.[0]?.filename && (
        <div className="w-[40%]">
          <FileUpload
            accept="application/pdf"
            id="kyc_attachment"
            label=""
            initialSelectedFile={storeBasicDetails?.kyc_attachment_1}
            formatCriteria=""
            maxSize={20971520}
            defaultIcon={true}
            deleteIcon={false}
            downloadIcon={true}
            showHeading={false}
            disable={true}
          />
        </div>
      )}
      {!storeBasicDetails?.kyc_attachment_1?.[0]?.filename && (
        <div className="w-[40%]">
          <FileUpload
            accept="application/pdf"
            id="kyc_attachment"
            label=""
            initialSelectedFile={[]}
            formatCriteria=""
            maxSize={20971520}
            defaultIcon={true}
            deleteIcon={false}
            downloadIcon={true}
            showHeading={false}
            disable={true}
          />
        </div>
      )}
      <div className="form_row my-[24px] relative">
        <CheckboxInput
          className={`flex text-sm disable`}
          name="consent"
          label="I authorize ONDC, on behalf of my organization, to share my KYC information with other Network Participants and I certify that the information provided in this KYC section is correct."
          checked={storeBasicDetails?.consent}
        />
      </div>
    </div>
  );
};

export default BasicInfoDetails;
