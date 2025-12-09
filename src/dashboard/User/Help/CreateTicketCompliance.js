import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import DateInput from "../../../common/FormsFields/DateInput/DateInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../common/FormsFields/FileUpload/FileUpload";
import TextArea from "../../../common/FormsFields/TextArea/TextArea";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import SubmitBtn from "../../../common/submitBtn";
import { apiCallPost, fileCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";

const CreateTicketCompliance = ({
  setIsSuccess,
  setShowMsg,
  configOptions,
  npOptions,
}) => {
  const [createTicketData, setCreateTicketData] = useState({});
  const [npConfigOptions, setNpConfigOptions] = useState({});
  const [error, setError] = useState(false);
  const [additionalFieldsFilled, setAdditionalFieldsFilled] = useState(false);
  const userData = useSelector((state) => state?.userDetails?.user) || {};

  // Form Dropdown values
  const subCategoriesOption = [
    { value: "bug", label: "Bug" },
    { value: "task", label: "Task" },
  ];

  const issueTypeOtions = [
    {
      id: "issue1",
      value: "All Sellers/Particular Seller/Product not visible",
      label: "All Sellers/Particular Seller/Product not visible",
    },
    {
      id: "issue2",
      value: "Buyer App Promoting own sellers",
      label: "Buyer App Promoting own sellers",
    },
    {
      id: "issue3",
      value: "Seller App sending unsolicited marketing communication",
      label: "Seller App sending unsolicited marketing communication",
    },
    {
      id: "issue4",
      value: "Buyer App modified seller's product details w/o permission",
      label: "Buyer App modified seller's product details w/o permission",
    },
    {
      id: "issue5",
      value: "Discriminatory behaviour by Seller Apps ",
      label: "Discriminatory behaviour by Seller Apps ",
    },
    {
      id: "issue6",
      value: "Seller/product rank not as per Buyer App's sorting logic",
      label: "Seller/product rank not as per Buyer App's sorting logic",
    },
    {
      id: "issue7",
      value: "Discriminatory treatment by Logistics Service Providers",
      label: "Discriminatory treatment by Logistics Service Providers",
    },
  ];

  const issueSubTypeOptions = {
    issue1: [
      {
        value: "Store not visible",
        label: "Store not visible",
      },
      {
        value: "Product not visible",
        label: "Product not visible",
      },
      {
        value: "All store of Seller NP not visible",
        label: "All store of Seller NP not visible",
      },
    ],
    issue4: [
      {
        value:
          "Buyer App has modified product images without seller's permission",
        label:
          "Buyer App has modified product images without seller’s permission",
      },
      {
        value:
          "Buyer App has modified product image quality without seller's permission",
        label:
          "Buyer App has modified product image quality without seller’s permission",
      },
      {
        value:
          "Buyer App has modified product information without seller’s permission",
        label:
          "Buyer App has modified product information without seller’s permission",
      },
      {
        value:
          "Buyer App has modified price, offer terms, return/refund policy etc.",
        label:
          "Buyer App has modified price, offer terms, return/refund policy etc.",
      },
      {
        value: "Buyer App has modified my store timings as displayed to buyers",
        label: "Buyer App has modified my store timings as displayed to buyers",
      },
      {
        value:
          "Buyer App has modified my store location as displayed to buyers",
        label:
          "Buyer App has modified my store location as displayed to buyers",
      },
      {
        value: "Other",
        label: "Other",
      },
    ],

    issue5: [
      {
        value: "Seller App not responding to Buyer App’s search requests",
        label: "Seller App not responding to Buyer App’s search requests",
      },
      {
        value:
          "Seller App not offering prices/offer terms as offered to other buyer apps",
        label:
          "Seller App not offering prices/offer terms as offered to other buyer apps",
      },
      {
        value:
          "Seller App  not offering features or parts of the offer as visible on other Buyer Apps",
        label:
          "Seller App  not offering features or parts of the offer as visible on other Buyer Apps",
      },
      {
        value: "Other form of differential treatment",
        label: "Other form of differential treatment",
      },
    ],
    issue7: [
      {
        value: "Logistics service provider not responding to search requests",
        label: "Logistics service provider not responding to search requests",
      },
      {
        value:
          "Logistics service provider not offering prices/offer terms as offered to other logistics buyers",
        label:
          "Logistics service provider not offering prices/offer terms as offered to other logistics buyers",
      },
      {
        value:
          "Logistics service provider not offering features or parts of the offer as visible to other logistics buyers",
        label:
          "Logistics service provider not offering features or parts of the offer as visible to other logistics buyers",
      },
      {
        value: "Other form of differential treatment",
        label: "Other form of differential treatment",
      },
    ],
  };

  // handle form text/date input
  const changeHandler = (name, value) => {
    setCreateTicketData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  // get npconfig values on select of np
  const getNpConfig = async (selectedNp) => {
    setCreateTicketData({
      ...createTicketData,
      np: selectedNp,
      npConfig: {},
    });

    const payload = {
      user_id: userData.user_id,
      organisation_id: selectedNp?.id,
    };
    const res = await apiCallPost(
      URLS?.TICKET_CONFIG_META,
      payload,
      true,
      true
    );
    if (res.status === 200) {
      // Get Configuration list from response
      const npConfigArray = [];
      res?.data?.data?.org_congif?.map((configItem) => {
        npConfigArray.push({
          value:
            configItem?.roles?.role_name +
            "-" +
            configItem?.categories?.name +
            "-" +
            configItem?.transaction_types.name,
          label:
            configItem?.roles?.role_name +
            "-" +
            configItem?.categories?.name +
            "-" +
            configItem?.transaction_types.name,
        });
      });
      setNpConfigOptions(npConfigArray);
    }
  };

  const handleIssueChange = (selectedIssue) => {
    setAdditionalFieldsFilled(false);
    issueSubTypeOptions[selectedIssue.id]
      ? setCreateTicketData({
          ...createTicketData,
          issueType: selectedIssue,
          issueSubType: null,
        })
      : setCreateTicketData({
          ...createTicketData,
          issueType: selectedIssue,
          issueSubType: "NA",
        });
  };

  // reset additional fields on issue type change

  useEffect(() => {
    if (additionalFieldsFilled === false) {
      // reset all additional fields and sub issue
      setCreateTicketData({
        ...createTicketData,
        providerIdStore: "",
        transactionIdOnSearch: "",
        on_searchDate: null,
        sellerDeclaration: {},
        nackReason: "",
        errorCodeCatalogRejection: "",
        sellerDeclarationEvidence: {},
        providerVisibility: {},
        providerIdSeller: "",
        buyerReadDisclosure: {},
        sellerDisclosureUrl: "",
        buyerDisclosureUrl: "",
        logisticBuyerReadDisclosure: {},
        logisticDisclosureUrl: "",
      });
    }
  }, [additionalFieldsFilled]);

  // check if additional fields are filled or not
  useEffect(() => {
    if (additionalFieldsFilled === false) {
      if (
        createTicketData?.issueType?.id === "issue1" &&
        !!createTicketData?.providerIdStore &&
        !!createTicketData?.transactionIdOnSearch &&
        !!createTicketData?.on_searchDate &&
        !!createTicketData?.sellerDeclaration &&
        !!createTicketData?.nackReason &&
        !!createTicketData?.sellerDeclarationEvidence &&
        !!createTicketData?.providerVisibility
      ) {
        setAdditionalFieldsFilled(true);
      } else if (
        createTicketData?.issueType?.id === "issue4" &&
        !!createTicketData?.providerIdSeller &&
        !!createTicketData?.transactionIdOnSearch
      ) {
        setAdditionalFieldsFilled(true);
      } else if (
        createTicketData?.issueType?.id === "issue5" &&
        !!createTicketData?.buyerReadDisclosure
      ) {
        setAdditionalFieldsFilled(true);
      } else if (
        createTicketData?.issueType?.id === "issue6" &&
        !!createTicketData?.providerIdSeller &&
        !!createTicketData?.transactionIdOnSearch
      ) {
        setAdditionalFieldsFilled(true);
      } else if (
        createTicketData?.issueType?.id === "issue7" &&
        !!createTicketData?.logisticBuyerReadDisclosure
      ) {
        setAdditionalFieldsFilled(true);
      } else if (
        createTicketData?.issueType?.id === "issue2" ||
        createTicketData?.issueType?.id === "issue3"
      ) {
        setAdditionalFieldsFilled(true);
      }
    }
  }, [createTicketData]);

  // check required fields filled or not
  const checkDisable = () => {
    let isValid;
    if (
      !!createTicketData?.subCategory?.value &&
      !!createTicketData?.config?.value &&
      !!createTicketData?.np?.value &&
      !!createTicketData?.npConfig?.value &&
      !!createTicketData?.issueType?.value &&
      (!issueSubTypeOptions[createTicketData?.issueType.id] ||
        !!createTicketData?.issueSubType?.value) &&
      !!createTicketData?.dueDate &&
      !!createTicketData?.summary &&
      !!additionalFieldsFilled
    ) {
      isValid = false;
    } else {
      isValid = true;
    }
    return isValid;
  };

  // form submit handler
  const submitHandler = async () => {
    let formData = new FormData();
    formData.append("ticket_category", "compliance");
    formData.append(
      "ticket_sub_category",
      createTicketData?.subCategory?.value
    );
    formData.append("summary", createTicketData?.summary);
    formData.append("attachment", createTicketData?.attachment || null);
    formData.append("np", createTicketData?.np?.value);
    formData.append(
      "message",
      `Ticket-Category: Compliances <br> 
    Sub-Category: ${createTicketData?.subCategory?.value} <br> 
    Configuration: ${createTicketData?.config?.value} <br>
    Raised for NP: ${createTicketData?.np?.label} <br>
    Raised for Configuration: ${createTicketData?.npConfig?.value} <br>
    Issue-Type: ${createTicketData?.issueType?.value} <br> 
    ${
      createTicketData?.issueSubType?.value
        ? "Issue-Sub-Type: " + createTicketData?.issueSubType?.value + "<br>"
        : ""
    } 
    Due Date: ${createTicketData?.dueDate
      .toLocaleDateString("pt-PT")
      .slice(0, 10)} <br>

    ${
      createTicketData?.providerIdStore
        ? "Provider ID of the store: " +
          createTicketData?.providerIdStore +
          "<br>"
        : ""
    }

    ${
      createTicketData?.transactionIdOnSearch
        ? "Transaction Id from on-search: " +
          createTicketData?.transactionIdOnSearch +
          "<br>"
        : ""
    }

    ${
      createTicketData?.sellerDeclaration.value
        ? "Seller App declares they have read Buyer App's listing criteria and the exclusion is not in line as per the disclosures: " +
          createTicketData?.sellerDeclaration?.value +
          "<br>"
        : ""
    }

    ${
      createTicketData?.nackReason
        ? "NACK reason from Gateway Rejection Report: " +
          createTicketData?.nackReason +
          "<br>"
        : ""
    }

    ${
      createTicketData?.errorCodeCatalogRejection
        ? "Error code from the catalog Rejection Report: " +
          createTicketData?.errorCodeCatalogRejection +
          "<br>"
        : ""
    }

    ${
      createTicketData?.sellerDeclarationEvidence?.value
        ? "Seller App declares they have submitted evidence of the store not being visible: " +
          createTicketData?.sellerDeclarationEvidence?.value +
          "<br>"
        : ""
    }

    ${
      createTicketData?.providerVisibility?.value
        ? "Is the provider visible on other buyer apps: " +
          createTicketData?.providerVisibility?.value +
          "<br>"
        : ""
    }

    ${
      createTicketData?.providerIdSeller
        ? "Provider Id of the seller whose inventory is not visible: " +
          createTicketData?.providerIdSeller +
          "<br>"
        : ""
    }

    ${
      createTicketData?.buyerReadDisclosure?.value
        ? "Buyer App has read Seller App's disclosures on differential treatment: " +
          createTicketData?.buyerReadDisclosure?.value +
          "<br>"
        : ""
    }

    ${
      createTicketData?.sellerDisclosureUrl
        ? "URL of disclosure by Seller App for differential treatment: " +
          createTicketData?.sellerDisclosureUrl +
          "<br>"
        : ""
    }

    ${
      createTicketData?.buyerDisclosureUrl
        ? "URL of  Buyer App's disclosure on sorting parameters: " +
          createTicketData?.buyerDisclosureUrl +
          "<br>"
        : ""
    }

    ${
      createTicketData?.logisticBuyerReadDisclosure?.value
        ? "Logistics Buyer has read the Logistics Service Provider's disclosures on differential treatment: " +
          createTicketData?.logisticBuyerReadDisclosure?.value +
          "<br>"
        : ""
    }

    ${
      createTicketData?.logisticDisclosureUrl
        ? "URL of disclosure by Logistic Service Provider for differential treatment: " +
          createTicketData?.logisticDisclosureUrl +
          "<br>"
        : ""
    }

    Summary: ${createTicketData?.summary} <br> 
    Description: ${createTicketData?.description || "NA"} <br> 
    Related Ticket IDs: ${createTicketData?.relatedTickets || "NA"}  <br>`
    );

    const res = await fileCallPost(
      URLS?.TICKET_MANAGEMENT_SUBMIT,
      formData,
      true,
      true
    );
    const msg = res?.data?.data?.message || "Success";
    if (res?.status === 200) {
      setError(false); // need to remove this line
      setIsSuccess(true);
      setShowMsg(msg);
      setCreateTicketData({
        config: {},
        issueType: {},
        issueSubType: {},
        np: {},
        npConfig: {},
      });
    }
  };

  return (
    <div className="border border-colorLightGrey rounded-[20px] p-12p md:p-24p ">
      <div className="font-bold text-base text-colorLightBlack mb-24p">
        Please fill the below details to Create Compliance Ticket
      </div>
      <div className="grid gap-x-12p grid-cols-1 md:grid-cols-3">
        <DropdownInput
         title="Sub-Category"
          name="sub-category"
          placeholder="Sub-Category"
          value={createTicketData?.subCategory}
          options={subCategoriesOption}
          className=""
          onChange={(selectedOption) =>
            setCreateTicketData({
              ...createTicketData,
              subCategory: selectedOption,
            })
          }
          validationType="dropDown"
          validateSelf={true}
          error={error}
          required={true}
          errorMessage="Please select value for sub category."
        />
        <div className=" col-span-2">
          <DropdownInput
           title ="Configuration"
            name="configuration"
            placeholder="Configuration"
            value={createTicketData?.config}
            options={configOptions}
            className=""
            onChange={(selectedOption) =>
              setCreateTicketData({
                ...createTicketData,
                config: selectedOption,
              })
            }
            validationType="dropDown"
            validateSelf={true}
            error={error}
            required={true}
            errorMessage="Please select value for Configuration."
          />
        </div>
      </div>

      <div className="grid gap-x-12p grid-cols-1 md:grid-cols-3">
        <DropdownInput
         title="Raised for NP"
          name="Raised for NP"
          placeholder="Raised for NP"
          value={createTicketData?.np}
          options={npOptions}
          className=""
          onChange={(selectedOption) => getNpConfig(selectedOption)}
          validationType="dropDown"
          validateSelf={true}
          error={error}
          required={true}
          errorMessage="Please select value for raised for NP."
        />
        <div className=" col-span-2">
          <DropdownInput
           title="Raised for Configuration"
            name="Raised for Configuration"
            placeholder="Raised for Configuration"
            value={createTicketData?.npConfig}
            options={npConfigOptions}
            className=""
            onChange={(selectedOption) =>
              setCreateTicketData({
                ...createTicketData,
                npConfig: selectedOption,
              })
            }
            validationType="dropDown"
            validateSelf={true}
            error={error}
            required={true}
            errorMessage="Please select value for Raised for Configuration."
          />
        </div>
      </div>

      <div className="grid gap-x-12p grid-cols-1 md:grid-cols-3">
        <DropdownInput
        title="Issue Type"
          name="issueType"
          placeholder="Issue Type"
          value={createTicketData?.issueType}
          options={issueTypeOtions}
          className=""
          onChange={(selectedOption) => handleIssueChange(selectedOption)}
          validationType="dropDown"
          validateSelf={true}
          error={error}
          required={true}
          errorMessage="Please select issue type."
        />

        {/* issue sub type */}
        <DropdownInput
        title="Issue Sub-Type"
          name="issueSubType"
          placeholder="Issue Sub-Type"
          value={createTicketData?.issueSubType}
          options={issueSubTypeOptions[createTicketData?.issueType?.id]}
          className=""
          isDisabled={
            issueSubTypeOptions[createTicketData?.issueType?.id] ? false : true
          }
          onChange={(selectedOption) =>
            setCreateTicketData({
              ...createTicketData,
              issueSubType: selectedOption,
            })
          }
          validationType="dropDown"
          validateSelf={true}
          error={error}
          required={true}
          errorMessage="Please select issue sub type."
        />

        <div className="w-full mb-24p">
          <DateInput
            name="Due Date"
            passDateToComponent={(date) => {
              setCreateTicketData({
                ...createTicketData,
                dueDate: date,
              });
            }}
            selectedDate={createTicketData.dueDate || null}
            minDate={new Date()}
            classParent=""
            dateFormat="dd/MM/yyyy"
            required={true}
          />
        </div>
      </div>

      {/* conditional input fields */}
      <div className="grid gap-x-12p grid-cols-1 md:grid-cols-3">
        {createTicketData?.issueType?.id === "issue1" && (
          <>
            <TextInput
              className=""
              label="Provider Id of the store"
              name="providerIdStore"
              validationType="name"
              value={createTicketData?.providerIdStore || ""}
              onChange={(e) => changeHandler("providerIdStore", e.target.value)}
              errorMessage="Please enter provider ID of the store"
              required={true}
            />

            <TextInput
              className=""
              label="Transaction Id from on-search"
              name="transactionIdOnSearch"
              validationType="name"
              value={createTicketData?.transactionIdOnSearch || ""}
              onChange={(e) =>
                changeHandler("transactionIdOnSearch", e.target.value)
              }
              errorMessage="Please enter transaction Id from on-search"
              required={true}
            />

            <div className="w-full mb-24p">
              <DateInput
                name="Date for sending on_search"
                passDateToComponent={(date) => {
                  setCreateTicketData({
                    ...createTicketData,
                    on_searchDate: date,
                  });
                }}
                selectedDate={createTicketData.on_searchDate || null}
                classParent=""
                dateFormat="dd/MM/yyyy"
                required={true}
              />
            </div>

            <DropdownInput
              name="sellerDeclaration"
              placeholder="Seller App declares they have read Buyer App's listing criteria and the exclusion is not in line as per the disclosures"
              title="Seller App declares they have read Buyer App's listing criteria and the exclusion is not in line as per the disclosures"
              value={createTicketData?.sellerDeclaration}
              options={[
                { value: "Yes", label: "Yes" },
                { value: "No", label: "No" },
              ]}
              className=""
              onChange={(selectedOption) =>
                setCreateTicketData({
                  ...createTicketData,
                  sellerDeclaration: selectedOption,
                })
              }
              validationType="dropDown"
              validateSelf={true}
              error={error}
              required={true}
              errorMessage="Please select an option."
            />

            <TextInput
              className=""
              label="NACK reason from Gateway Rejection Report"
              name="nackReason"
              validationType="name"
              value={createTicketData?.nackReason || ""}
              onChange={(e) => changeHandler("nackReason", e.target.value)}
              errorMessage="Please enter NACK reason"
              required={true}
            />

            <TextInput
              className=""
              label="Error code from the catalog Rejection Report"
              name="errorCodeCatalogRejection"
              validationType="name"
              value={createTicketData?.errorCodeCatalogRejection || ""}
              onChange={(e) =>
                changeHandler("errorCodeCatalogRejection", e.target.value)
              }
              errorMessage="Please enter Error code"
              required={false}
            />
            <div className="col-span-2">
              <DropdownInput
                name="sellerDeclarationEvidence"
                placeholder="Seller App declares they have submitted evidence of the store not being visible"
                title="Seller App declares they have submitted evidence of the store not being visible"
                value={createTicketData?.sellerDeclarationEvidence}
                options={[
                  { value: "Yes", label: "Yes" },
                  { value: "No", label: "No" },
                ]}
                className=""
                onChange={(selectedOption) =>
                  setCreateTicketData({
                    ...createTicketData,
                    sellerDeclarationEvidence: selectedOption,
                  })
                }
                validationType="dropDown"
                validateSelf={true}
                error={error}
                required={true}
                errorMessage="Please select an option."
              />
            </div>

            <DropdownInput
              name="providerVisibility"
              placeholder="Is the provider visible on other buyer apps?"
              title="Is the provider visible on other buyer apps?"
              value={createTicketData?.providerVisibility}
              options={[
                { value: "Yes", label: "Yes" },
                { value: "No", label: "No" },
              ]}
              className=""
              onChange={(selectedOption) =>
                setCreateTicketData({
                  ...createTicketData,
                  providerVisibility: selectedOption,
                })
              }
              validationType="dropDown"
              validateSelf={true}
              error={error}
              required={true}
              errorMessage="Please select an option."
            />
          </>
        )}

        {createTicketData?.issueType?.id === "issue4" && (
          <>
            <TextInput
              className=""
              label="Provider Id of the seller whose inventory is not visible"
              name="providerIdSeller"
              validationType="name"
              value={createTicketData?.providerIdSeller || ""}
              onChange={(e) =>
                changeHandler("providerIdSeller", e.target.value)
              }
              errorMessage="Please enter Provider Id of the seller"
              required={true}
            />

            <TextInput
              className=""
              label="Transaction Id from on-search"
              name="transactionIdOnSearch"
              validationType="name"
              value={createTicketData?.transactionIdOnSearch || ""}
              onChange={(e) =>
                changeHandler("transactionIdOnSearch", e.target.value)
              }
              errorMessage="Please enter Transaction Id from on-search"
              required={true}
            />
          </>
        )}

        {createTicketData?.issueType?.id === "issue5" && (
          <>
            <div className="col-span-2">
              <DropdownInput
                name="buyerReadDisclosure"
                placeholder="Buyer App has read Seller App's disclosures on differential treatment"
                title="Buyer App has read Seller App's disclosures on differential treatment"
                value={createTicketData?.buyerReadDisclosure}
                options={[
                  { value: "Yes", label: "Yes" },
                  { value: "No", label: "No" },
                ]}
                className=""
                onChange={(selectedOption) =>
                  setCreateTicketData({
                    ...createTicketData,
                    buyerReadDisclosure: selectedOption,
                  })
                }
                validationType="dropDown"
                validateSelf={true}
                error={error}
                required={true}
                errorMessage="Please select an option."
              />
            </div>

            <TextInput
              className=""
              label="URL of disclosure by Seller App for differential treatment"
              name="sellerDisclosureUrl"
              value={createTicketData?.sellerDisclosureUrl || ""}
              onChange={(e) =>
                changeHandler("sellerDisclosureUrl", e.target.value)
              }
              errorMessage="Please enter URL"
              maxLength={500}
            />
          </>
        )}

        {createTicketData?.issueType?.id === "issue6" && (
          <>
            <TextInput
              className=""
              label="Provider Id of the seller whose inventory is not visible"
              name="providerIdSeller"
              validationType="name"
              value={createTicketData?.providerIdSeller || ""}
              onChange={(e) =>
                changeHandler("providerIdSeller", e.target.value)
              }
              errorMessage="Please enter Provider Id of the seller"
              required={true}
            />

            <TextInput
              className=""
              label="Transaction Id from on-search"
              name="transactionIdOnSearch"
              validationType="name"
              value={createTicketData?.transactionIdOnSearch || ""}
              onChange={(e) =>
                changeHandler("transactionIdOnSearch", e.target.value)
              }
              errorMessage="Please enter Transaction Id from on-search"
              required={true}
            />

            <TextInput
              className=""
              label="URL of Buyer App's disclosures on sorting parameters"
              name="buyerDisclosureUrl"
              value={createTicketData?.buyerDisclosureUrl || ""}
              onChange={(e) =>
                changeHandler("buyerDisclosureUrl", e.target.value)
              }
              errorMessage="Please enter URL"
            />
          </>
        )}

        {createTicketData?.issueType?.id === "issue7" && (
          <>
            <DropdownInput
              name="logisticBuyerReadDisclosure"
              placeholder="Logistics Buyer has read the Logistics Service Provider's disclosures on differential treatment"
              title="Logistics Buyer has read the Logistics Service Provider's disclosures on differential treatment"
              value={createTicketData?.logisticBuyerReadDisclosure}
              options={[
                { value: "Yes", label: "Yes" },
                { value: "No", label: "No" },
              ]}
              className=""
              onChange={(selectedOption) =>
                setCreateTicketData({
                  ...createTicketData,
                  logisticBuyerReadDisclosure: selectedOption,
                })
              }
              validationType="dropDown"
              validateSelf={true}
              error={error}
              required={true}
              errorMessage="Please select an option."
            />
            <div className=" col-span-2">
              <TextInput
                className=""
                label="URL of disclosure by Logistics Service Provider for differential treatment"
                name="logisticDisclosureUrl"
                value={createTicketData?.logisticDisclosureUrl || ""}
                onChange={(e) =>
                  changeHandler("logisticDisclosureUrl", e.target.value)
                }
                errorMessage="Please enter URL"
              />
            </div>
          </>
        )}

        {/* ends */}
      </div>

      <TextInput
        className=""
        label="Summary"
        name="summary"
        validationType="name"
        value={createTicketData?.summary || ""}
        onChange={(e) => changeHandler("summary", e.target.value)}
        errorMessage="Please enter value for Summary"
        required={true}
      />
      <TextArea
        className=""
        label="Description"
        name="description"
        value={createTicketData?.description || ""}
        onChange={(e) => changeHandler("description", e.target.value)}
        errorMessage="Please enter value for Description"
        required={false}
      />
      <div className="max-w-[300px] w-full mb-24p">
        <FileUpload
          imageHandler={(data) => changeHandler("attachment", data[0])}
          multiple={false}
          formatCriteria=".pdf/.docx/.xlsx/.ppt/.jpeg/.png/.mp4/.json, Max size 5 MB"
          maxFile={8}
          maxSize={5242880}
          initialSelectedFile={createTicketData?.attachment || []}
          defaultIcon={true}
          required={false}
          accept="application/pdf,/application/docx,image/png, image/jpeg , application/json, application/vnd.ms-excel, application/vnd.ms-powerpoint, application/vnd.openxmlformats-officedocument.presentationml.slideshow, application/vnd.openxmlformats-officedocument.presentationml.presentation, video/mp4"
        />
      </div>
      <div className="grid gap-x-12p grid-cols-1 md:grid-cols-2">
        <TextInput
          className=""
          label="Related Ticket ID's (If Any)"
          name="relatedTickets"
          value={createTicketData?.relatedTickets || ""}
          onChange={(e) => changeHandler("relatedTickets", e.target.value)}
          errorMessage="Please enter value for Related Ticket ID"
          required={false}
        />
      </div>
      <div className="w-full max-w-[300px]">
        <SubmitBtn
          type="submit"
          name="Create Ticket"
          onClickFunc={() => submitHandler()}
          className={`${checkDisable() && "disable"}`}
        />
      </div>
    </div>
  );
};

export default CreateTicketCompliance;
