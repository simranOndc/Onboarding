import { useEffect, useMemo, useState } from "react";
import { tailwindClass } from "../../dashboard/User/Profile/tailwindClasses";
import { apiCallPost, fileCallPost } from "../../utils/api";
import {
  checkValidation,
  INDIAN_COUNTRY_CODE,
  isEmpty,
} from "../../utils/common";
import { URLS } from "../../utils/endpoints";
import DeleteIcon from "../icons/DeleteIcon";
import EditIcon from "../icons/EditIcon";
import SubmitBtn from "../submitBtn";
import Agreement from "./Agreement";
import BillingAddress from "./BillingAddress";
import FormSubHeading from "./FormSubHeading";
import NOCADetails from "./NOCA";
import Oca from "./OCA";
import OrgDetails from "./OrgDetails";
import SPOCDetails from "./SPOCDetails";
import SigningAuthority from "./SigningAuthority";
import TSPDetails from "./TSP";
import {
  booleanOptions,
  initialDataBilling,
  initialDataNOCA,
  initialDataOCA,
  initialDataProdSubscriber,
  initialDataSpoc,
  initialDataUATSubscriber,
} from "./constant";
import ProdSubscriber from "./subscriberProd";
import UATSubscriber from "./subscriberUAT";
import { makePayloadFields } from "./utils";

// Destructuring Tailwind class references
const { integration_wrapper, int_heading, form_heading, grey_wrp, delete_btn } =
  tailwindClass;

const NBBLIntegration = ({ admin = false, orgId }) => {
  // Initializing all form and view-related states
  const [nbblData, setNBBLData] = useState({});
  const [spocData, setSpocData] = useState([initialDataSpoc]);
  const [nocaData, setNocaData] = useState([]);
  const [ocaData, setOcaData] = useState([]);
  const [billingData, setBillingData] = useState([initialDataBilling]);
  const [metaData, setMetaData] = useState({});
  const [countryOptions, setCountryOptions] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [prodSubscriberData, setProdSubscriberData] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [error, setError] = useState(true);
  const [uatSubscriberData, setUATSubscriberData] = useState([
    initialDataUATSubscriber,
  ]);
  const [matchAccountNumber, setMatchAccountNumber] = useState(true);

  // Fetch data on component mount or on data submission status change
  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (admin || nbblData?.is_submitted) {
      setIsEdit(false);
    } else {
      setIsEdit(true);
    }
    setViewData();
  }, [nbblData?.is_submitted, admin]);

  // Validates billing section
  const hasOrgError = useMemo(() => {
    const {
      organisation_id,
      organisation_name,
      website_url,
      entity_name,
      pan_number,
      gst_number,
    } = nbblData;

    return (
      checkValidation("name", organisation_id) ||
      checkValidation("name", organisation_name) ||
      checkValidation("url", website_url) ||
      checkValidation("dropDown", entity_name) ||
      checkValidation("pan", pan_number) ||
      checkValidation("dropDown", gst_number) ||
      isEmpty(nbblData.pan_doc) ||
      isEmpty(nbblData.gstin_doc)
    );
  }, [nbblData]);

  // Validates billing section
  const hasBillingAddressError = useMemo(() => {
    return billingData.some((item) => {
      const { address, town, city, country_id, state_id, pin_code } = item;
      return (
        checkValidation("name", address) ||
        checkValidation("name", town) ||
        checkValidation("name", city) ||
        checkValidation("dropDown", country_id) ||
        checkValidation("dropDown", state_id) ||
        checkValidation("pincode", pin_code)
      );
    });
  }, [billingData]);

  // Validates SPOC section
  const hasSpocError = useMemo(() => {
    return spocData.some((spoc) => {
      const { nbbl_spoc_name, nbbl_spoc_email, nbbl_spoc_mobile } = spoc;
      return (
        checkValidation("name", nbbl_spoc_name) ||
        checkValidation("email", nbbl_spoc_email) ||
        checkValidation("mobile", nbbl_spoc_mobile)
      );
    });
  }, [spocData]);

  // Validates UAT subscriber section
  const hasUATError = useMemo(() => {
    return uatSubscriberData.some((uat) => {
      const {
        endpoint_url,
        subscriber_id,
        public_key,
        public_key_expiry_date,
        is_last_mile,
      } = uat;
      return (
        checkValidation("url", endpoint_url) ||
        checkValidation("dropDown", subscriber_id) ||
        checkValidation("kye_64", public_key) ||
        checkValidation("date", public_key_expiry_date) ||
        checkValidation("dropDown", is_last_mile)
      );
    });
  }, [uatSubscriberData]);

  const hasProdError = useMemo(() => {
    return prodSubscriberData.some((item) => {
      const {
        endpoint_url,
        subscriber_id,
        public_key,
        public_key_expiry_date,
        is_last_mile,
      } = item;
      return (
        checkValidation("url", endpoint_url) ||
        checkValidation("dropDown", subscriber_id) ||
        checkValidation("kye_64", public_key) ||
        checkValidation("date", public_key_expiry_date) ||
        checkValidation("dropDown", is_last_mile)
      );
    });
  }, [prodSubscriberData]);

  // Validates NOCA details
  const hasNOCAError = useMemo(() => {
    return nocaData.some((item) => {
      const {
        subscriber_id,
        role_id,
        bank_name,
        name_as_per_acc,
        account_number,
        reconfirm_account_number,
        ifsc_code,
        bank_doc,
      } = item;
      return (
        checkValidation("dropDown", subscriber_id) ||
        checkValidation("dropDown", role_id) ||
        checkValidation("text", bank_name) ||
        checkValidation("name", name_as_per_acc) ||
        checkValidation("number", account_number) ||
        checkValidation("number", reconfirm_account_number) ||
        checkValidation("ifsc", ifsc_code) ||
        isEmpty(bank_doc)
      );
    });
  }, [nocaData]);

  // Validates OCA details
  const hasOCAError = useMemo(() => {
    return ocaData.some((item) => {
      const {
        subscriber_id,
        role_id,
        bank_name,
        name_as_per_acc,
        account_number,
        reconfirm_account_number,
        ifsc_code,
        bank_doc,
      } = item;
      return (
        checkValidation("dropDown", subscriber_id) ||
        checkValidation("dropDown", role_id) ||
        checkValidation("text", bank_name) ||
        checkValidation("name", name_as_per_acc) ||
        checkValidation("number", account_number) ||
        checkValidation("number", reconfirm_account_number) ||
        checkValidation("ifsc", ifsc_code) ||
        isEmpty(bank_doc)
      );
    });
  }, [ocaData]);

  // Set error flag based on validation results
  useEffect(() => {
    if (
      hasBillingAddressError ||
      hasSpocError ||
      hasUATError ||
      hasProdError ||
      hasNOCAError ||
      hasOCAError ||
      hasOrgError
    ) {
      setError(true);
    } else {
      setError(false);
    }
  }, [
    hasSpocError,
    hasUATError,
    hasBillingAddressError,
    hasProdError,
    hasNOCAError,
    hasOCAError,
    isEdit,
    hasOrgError,
  ]);

  const fetchState = async (id) => {
    // Fetch data from the API
    const stateList = await apiCallPost(
      URLS.POST_STATE_LISTING,
      {
        countryId: id,
      },
      true,
      false
    );
    if (stateList?.status === 200 && stateList?.data?.data) {
      setStateList(stateList?.data?.data || []);
    }
  };

  // Reset local state from fetched server data
  const updateDataOnFetch = () => {
    const {
      nbbl_spoc_details = [],
      nbbl_bank_details_noca = [],
      nbbl_bank_details_oca = [],
      nbbl_billing_address = [],
      nbbl_subscriber_details_prod = [],
      nbbl_subscriber_details_uat = [],
      is_submitted,
    } = nbblData || {};

    const addReconfirm = (list = [], section, name) => {
      return list.map((item) => {
        item.subscriber_id = metaData?.[section]?.find((option) =>
          option.value === item?.subscriber_id ? option : null
        );
        return {
          ...item,
          role_id: metaData?.role?.find((option) =>
            option.value === item?.role_id ? option : null
          ),
          country_id: countryOptions?.find((option) =>
            option.value === item?.country_id ? option : null
          ),
          state_id:
            item.country_id == INDIAN_COUNTRY_CODE
              ? stateList?.find((option) =>
                  Number(option.value) === Number(item?.state_id)
                    ? option
                    : null
                )
              : item?.state_id,
          ifsc_code: item?.ifsc_code?.toUpperCase(),
          ...((name == "prod" && {
            is_last_mile: booleanOptions.find(
              (option) => Number(option.value) == Number(item?.is_last_mile)
            ),
          }) ||
            null),

          ...((name == "uat" && {
            is_last_mile: booleanOptions.find(
              (option) => option.value == item?.is_last_mile
            ),
          }) ||
            null),
          // Add reconfirm only if submitted
          ...(is_submitted && {
            reconfirm_account_number:
              item.reconfirm_account_number || item.account_number,
          }),
        };
      });
    };
    const updatedBillingAddress = addReconfirm(nbbl_billing_address);
    const updateNOCAData = addReconfirm(
      nbbl_bank_details_noca,
      "bank_prod_subscriber"
    );
    const updateOCAData = addReconfirm(
      nbbl_bank_details_oca,
      "bank_prod_subscriber"
    );
    const updatedUATSubscriberData = addReconfirm(
      nbbl_subscriber_details_uat,
      "subscriber_uat",
      "uat"
    );
    const updateProdSubscriberData = addReconfirm(
      nbbl_subscriber_details_prod,
      "subscriber_prod",
      "prod"
    );

    setSpocData(
      nbbl_spoc_details.length ? nbbl_spoc_details : [initialDataSpoc]
    );
    setNocaData(nbbl_bank_details_noca.length ? updateNOCAData : []);
    setOcaData(nbbl_bank_details_oca.length ? updateOCAData : []);
    setBillingData(
      nbbl_billing_address.length ? updatedBillingAddress : [initialDataBilling]
    );
    setProdSubscriberData(
      nbbl_subscriber_details_prod.length ? updateProdSubscriberData : []
    );
    setUATSubscriberData(
      nbbl_subscriber_details_uat.length
        ? updatedUATSubscriberData
        : [initialDataUATSubscriber]
    );
    setNBBLData((prev) => ({
      ...prev,
      nbbl_billing_address: updatedBillingAddress,
      nbbl_bank_details_noca: updateNOCAData,
      nbbl_bank_details_oca: updateOCAData,
      nbbl_subscriber_details_prod: updateProdSubscriberData,
    }));
  };

  // Fetch all required data and metadata on load
  const fetchData = async () => {
    const urlMetaData =
      admin === false ? URLS.NBBL_META_DATA : URLS.NBBL_META_DATA_ADMIN;
    const urlView =
      admin === false ? URLS.NP_NBBL_VIEW : URLS.NP_NBBL_VIEW_ADMIN;
    const viewPayload = admin === true ? { organisation_id: orgId } : {};
    const [data, meta, countryList] = await Promise.all([
      apiCallPost(urlView, viewPayload),
      apiCallPost(urlMetaData, viewPayload),
      apiCallPost(URLS.POST_COUNTRY_LISTING, {}),
      fetchState(INDIAN_COUNTRY_CODE),
    ]);

    if (meta?.status === 200 && meta?.data?.data) {
      setMetaData(meta?.data?.data || {});
    }

    if (countryList?.status === 200 && countryList?.data?.data) {
      setCountryOptions(countryList?.data?.data || {});
    }

    if (data?.status === 200 && data?.data?.data) {
      let _nbbl = data?.data?.data;
      setNBBLData({
        ..._nbbl,
        gst_number: meta?.data?.data.gst.find((option) =>
          option?.value == _nbbl?.gst_number ? option : null
        ),
        nbbl_board_resolution_doc: _nbbl?.nbbl_board_resolution_doc?.[0]?.url
          ? _nbbl?.nbbl_board_resolution_doc
          : [],
      });
      return data.data?.data;
    }
    return null;
  };

  // If data is submitted, lock the form and load view mode values
  const setViewData = () => {
    if (nbblData?.is_submitted) {
      updateDataOnFetch();
      setIsEdit(false);
    }
  };

  // Generic change handler for controlled components
  const handleChange = (index = 0, field, value, setFunction = () => {}) => {
    setFunction((prev) => {
      const updated = [...prev];
      const currentItem = updated[index];

      let actualValue;
      if (field === "public_key_expiry_date") {
        actualValue = value;
      } else {
        actualValue = value || "";
      }

      updated[index] = {
        ...currentItem,
        [field]: actualValue,
        ...(field === "country_id" ? { state_id: "" } : {}),
      };

      return updated;
    });
  };

  // Add item to dynamic list (e.g., add more SPOCs)
  const addMore = (fun, data) => {
    fun((prev) => [...prev, data]);
  };

  // Remove item from dynamic list
  const removeComp = (index, fun) => {
    fun((prev) => prev.filter((_, i) => i !== index));
  };
  // Handle when user click on cancel button
  const cancelHandler = async () => {
    const data = await fetchData();
    if (data?.is_submitted === true) {
      setViewData();
      setIsEdit(false);
    } else {
      updateDataOnFetch();
      setIsEdit(false);
      setError(false);
    }
  };

  // Submit handler to save all the data
  const submitHandler = async () => {
    const formData = new FormData();
    if (nbblData?.nbbl_board_resolution_doc?.[0]?.size) {
      formData.append(
        "nbbl_board_resolution_doc",
        nbblData?.nbbl_board_resolution_doc?.[0]
      );
    } else {
      formData.append(
        "nbbl_board_resolution_doc",
        nbblData?.nbbl_board_resolution_doc?.[0]?.filename
      );
    }

    if (nbblData?.pan_doc?.[0]?.size) {
      formData.append("pan_doc", nbblData?.pan_doc?.[0]);
    } else {
      formData.append("pan_doc", nbblData?.pan_doc?.[0]?.filename);
    }
    if (nbblData?.gstin_doc?.[0]?.size) {
      formData.append("gstin_doc", nbblData?.gstin_doc?.[0]);
    } else {
      formData.append("gstin_doc", nbblData?.gstin_doc?.[0]?.filename);
    }

    const rawData = {
      nbbl_billing_address: billingData,
      nbbl_spoc_details: spocData,
      nbbl_subscriber_details_uat: uatSubscriberData,
      nbbl_subscriber_details_prod: prodSubscriberData,
      nbbl_bank_details_noca: nocaData,
      nbbl_bank_details_oca: ocaData,
      tsp_np_id: nbblData?.tsp_np_id,
      gst_number: nbblData?.gst_number,
    };

    ocaData.forEach((item, index) => {
      if (item?.bank_doc?.[0]?.size) {
        formData.append("oca_doc_" + index, item.bank_doc?.[0]);
      } else {
        formData.append("oca_doc_" + index, item.bank_doc?.[0]?.filename);
      }
    });

    nocaData.forEach((item, index) => {
      if (item?.bank_doc?.[0]?.size) {
        formData.append("noca_doc_" + index, item.bank_doc?.[0]);
      } else {
        formData.append("noca_doc_" + index, item.bank_doc?.[0]?.filename);
      }
    });

    const fileRes = await fileCallPost(
      URLS.SAVE_SIGNING_AUTH_FILE,
      formData,
      true,
      true
    );

    // If file upload is successful, proceed to submit the data
    if (fileRes?.data?.status == "success") {
      const res = await apiCallPost(
        URLS.SUBMIT_NBBL_DETAILS,
        makePayloadFields(rawData),
        true,
        true
      );
      if (res?.status === 200 && res?.data?.status === "success") {
        fetchData();
        setIsEdit(false);
      }
    }
  };

  return (
    <div className={integration_wrapper}>
      <div className={int_heading}>
        <div className="flex justify-between flex-col">
          <div>NBBL Integration Details</div>
          <div className="mt-[4px] mb-[4px] text-sm text-[#00AEEF]">
            Not applicable for Participants in B2B, B2B Export, Credit,
            Insurance and Investment domains.
          </div>
        </div>
        {nbblData?.is_submitted && !admin && !isEdit && (
        <span onClick={() => setIsEdit(!isEdit)} className="cursor-pointer">
          <EditIcon />
        </span>
        )}
      </div>
      <div className="my-[24px] text-sm text-[#838383]">
        These details shall be shared with NBBL team on your behalf. Certain
        fields have been prefilled based on information that you have already
        filled earlier. Note, changes made here will update the linked
        information at ONDC.{" "}
        <a
          href="https://docs.google.com/document/d/1aTSkkYhq6ZBeT-rl8nQwmWAudCWf4Bo8/edit?usp=drive_link&ouid=116128480092402028877&rtpof=true&sd=true"
          className="text-colorDarkBlue font-bold underline"
          target="_blank"
          rel="noreferrer"
          download
        >
          Guidance document on NBBL Integration for RSF 2.0
        </a>
      </div>
      <div>
        <FormSubHeading showAddMore={false} count={"1."} title="Org Details" />
        <OrgDetails
          nbblData={nbblData}
          isEdit={isEdit}
          setNBBLData={setNBBLData}
          gst={metaData?.gst}
        />
      </div>
      <SigningAuthority
        nbblData={nbblData}
        setNBBLData={setNBBLData}
        isEdit={isEdit}
      />
      <div>
        <FormSubHeading
          addMore={addMore}
          initialData={initialDataBilling}
          setFunction={setBillingData}
          count={"3."}
          title="Billing Address"
          isEdit={isEdit}
          dataLength={billingData?.length || []}
          admin={admin}
        />
        {billingData.map((_, index) => {
          return (
            <div key={index} className={grey_wrp}>
              <BillingAddress
                index={index}
                isEdit={isEdit}
                billingData={billingData[index]}
                countryOptions={countryOptions}
                setBillingData={setBillingData}
                stateList={stateList}
                handleChange={(field, value) =>
                  handleChange(index, field, value, setBillingData)
                }
              />

              {isEdit && billingData?.length > 1 && (
                <div
                  onClick={() => removeComp(index, setBillingData)}
                  className={delete_btn}
                >
                  <DeleteIcon color="#E12E2E" /> Delete
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div>
        <FormSubHeading
          addMore={addMore}
          initialData={initialDataSpoc}
          setFunction={setSpocData}
          dataLength={spocData?.length || []}
          count={"4."}
          isEdit={isEdit}
          title="SPOC Details"
          admin={admin}
        />

        {spocData.map((_, index) => {
          return (
            <div key={index} className={grey_wrp}>
              <SPOCDetails
                index={index}
                isEdit={isEdit}
                spoc={spocData[index]}
                handleChange={(field, value) =>
                  handleChange(index, field, value, setSpocData)
                }
              />
              {isEdit && spocData?.length > 1 && (
                <div
                  onClick={() => removeComp(index, setSpocData)}
                  className={delete_btn}
                >
                  <DeleteIcon color="#E12E2E" /> Delete
                </div>
              )}
            </div>
          );
        })}
      </div>
      <TSPDetails
        isEdit={isEdit}
        nbblData={nbblData}
        setNBBLData={setNBBLData}
        tspBuyers={metaData?.tsp_buyers || []}
      />
      {
        <>
          <FormSubHeading
            addMore={addMore}
            initialData={initialDataUATSubscriber}
            setFunction={setUATSubscriberData}
            count={"6."}
            dataLength={uatSubscriberData?.length || []}
            title="Subscriber Detail for UAT"
            isEdit={isEdit}
            admin={admin}
          />

          {uatSubscriberData.map((_, index) => {
            return (
              <div key={index} className={grey_wrp}>
                <UATSubscriber
                  index={index}
                  isEdit={isEdit}
                  uatSubscriber={uatSubscriberData[index]}
                  subscriberDropDown={metaData?.subscriber_uat || []}
                  handleChange={(field, value) =>
                    handleChange(index, field, value, setUATSubscriberData)
                  }
                  setUATSubscriberData={setUATSubscriberData}
                />
                {isEdit && uatSubscriberData?.length > 1 && (
                  <div
                    onClick={() => removeComp(index, setUATSubscriberData)}
                    className={delete_btn}
                  >
                    <DeleteIcon color="#E12E2E" /> Delete
                  </div>
                )}
              </div>
            );
          })}
        </>
      }
      {
        <>
          <FormSubHeading
            addMore={addMore}
            isEdit={isEdit}
            initialData={initialDataProdSubscriber}
            setFunction={setProdSubscriberData}
            count={"7."}
            title="Subscriber Detail for PROD"
            dataLength={prodSubscriberData?.length || []}
            admin={admin}
          />

          {prodSubscriberData.map((_, index) => {
            return (
              <div key={index} className={grey_wrp}>
                <ProdSubscriber
                  index={index}
                  isEdit={isEdit}
                  prodSubscriber={prodSubscriberData?.[index]}
                  nbblData={nbblData}
                  subscriberDropDown={metaData?.subscriber_prod || []}
                  handleChange={(field, value) =>
                    handleChange(index, field, value, setProdSubscriberData)
                  }
                  setProdSubscriberData={setProdSubscriberData}
                />
                {isEdit && (
                  <div
                    onClick={() => removeComp(index, setProdSubscriberData)}
                    className={delete_btn}
                  >
                    <DeleteIcon color="#E12E2E" /> Delete
                  </div>
                )}
              </div>
            );
          })}
        </>
      }
      <section>
        <div className={form_heading}>
          <div>
            <span className="pr-[8px]">8.</span>Bank Detail
          </div>
        </div>

        <FormSubHeading
          addMore={addMore}
          initialData={initialDataNOCA}
          setFunction={setNocaData}
          count={""}
          title="Non-Operative Current Account (NOCA)"
          dataLength={nocaData?.length || []}
          isEdit={isEdit}
          admin={admin}
          className="text-[#606161] font-normal"
        />
        {nocaData.length > 0 && (
          <>
            {nocaData.map((_, index) => {
              return (
                <div key={index} className={grey_wrp}>
                  <div>
                    <NOCADetails
                      index={index}
                      isEdit={isEdit}
                      nocaData={nocaData?.[index]}
                      roleDropDown={metaData?.role || []}
                      matchAccountNumber={matchAccountNumber}
                      setMatchAccountNumber={setMatchAccountNumber}
                      handleChange={(field, value) =>
                        handleChange(index, field, value, setNocaData)
                      }
                      dropDownNOCASubscriberID={
                        metaData?.bank_prod_subscriber || []
                      }
                      bankSubscriberID={nbblData?.bankSubscriberID}
                    />
                  </div>
                  {isEdit && (
                    <div
                      onClick={() => removeComp(index, setNocaData)}
                      className={delete_btn}
                    >
                      <DeleteIcon color="#E12E2E" /> Delete
                    </div>
                  )}
                </div>
              );
            })}
          </>
        )}
        <FormSubHeading
          addMore={addMore}
          initialData={initialDataOCA}
          setFunction={setOcaData}
          count={""}
          title="Operative Current Account (OCA)"
          dataLength={ocaData?.length || []}
          isEdit={isEdit}
          admin={admin}
          className="text-[#606161] font-normal"
        />
        {ocaData.length > 0 && (
          <>
            {ocaData.map((_, index) => {
              return (
                <div key={index} className={grey_wrp}>
                  <div>
                    <Oca
                      index={index}
                      isEdit={isEdit}
                      ocaData={ocaData[index]}
                      handleChange={(field, value) =>
                        handleChange(index, field, value, setOcaData)
                      }
                      optionsOCASubscriberID={
                        metaData?.bank_prod_subscriber || []
                      }
                      roleOptions={metaData?.role || []}
                      setMatchAccountNumber={setMatchAccountNumber}
                    />
                  </div>
                  {isEdit && (
                    <div
                      onClick={() => removeComp(index, setOcaData)}
                      className={delete_btn}
                    >
                      <DeleteIcon color="#E12E2E" /> Delete
                    </div>
                  )}
                </div>
              );
            })}
          </>
        )}
      </section>
      <Agreement />

      {!admin && (
        <div className="flex flex-wrap gap-[12px]">
          <SubmitBtn
            type="button"
            name="Submit"
            className={`lg:min-w-[300px] mb-[12px] max-w-[262px] 
              ${
                error ||
                !matchAccountNumber ||
                !isEdit ||
                (nbblData?.is_tsp && !nbblData?.tsp_np_id)
                  ? "disable"
                  : ""
              }`}
            onClickFunc={() => submitHandler()}
          />

          {isEdit && (
            <SubmitBtn
              type="button"
              name="Cancel"
              className="button-outline lg:min-w-[300px] max-w-[262px]"
              onClickFunc={() => cancelHandler()}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default NBBLIntegration;
