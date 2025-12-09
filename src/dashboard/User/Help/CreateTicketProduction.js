import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../common/FormsFields/FileUpload/FileUpload";
import TextArea from "../../../common/FormsFields/TextArea/TextArea";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import SubmitBtn from "../../../common/submitBtn";
import { apiCallPost, fileCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import {
  apiCallOptions,
  issueSubTypeOptions,
  issueTypeJSON,
  subCategoriesOption,
} from "./utils";

const CreateTicketProduction = ({
  setIsSuccess,
  setShowMsg,
  configOptions,
  npOptions,
}) => {
  const [createTicketData, setCreateTicketData] = useState({});
  const [npConfigOptions, setNpConfigOptions] = useState({});
  const [issueTypeOptions, setIssueTypeOptions] = useState([]);
  const [error, setError] = useState(false);
  const userData = useSelector((state) => state?.userDetails?.user) || {};

  useEffect(() => {
    setCreateTicketData({ ...createTicketData, ["issueType"]: "" });
    if (createTicketData?.subCategory) {
      let _temp = issueTypeJSON?.find(
        (item) => item.id == createTicketData?.subCategory?.value
      );
      setIssueTypeOptions(_temp?.data);
    }
  }, [createTicketData?.subCategory]);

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
      !!createTicketData?.summary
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
    formData.append("ticket_category", "network-operations");
    formData.append(
      "ticket_sub_category",
      createTicketData?.subCategory?.value
    );
    formData.append("summary", createTicketData?.summary);
    formData.append("attachment", createTicketData?.attachment || null);
    formData.append("np", createTicketData?.np?.value);
    formData.append(
      "message",
      `Ticket-Category: Network Operations <br> 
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
    API Call: ${createTicketData?.apiCall?.value} <br>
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
        apiCall: {},
      });
    }
  };

  return (
    <div className="border border-colorLightGrey rounded-[20px] p-12p md:p-24p ">
      <div className="font-bold text-base text-colorLightBlack mb-24p">
        Please fill the below details to Create Network Operations Ticket
      </div>
      <div className="grid gap-x-12p grid-cols-1 md:grid-cols-3">
        <DropdownInput
          name="sub-category"
          placeholder="Sub-Category"
          title="Sub-Category"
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
            name="configuration"
            placeholder="Configuration"
            title="Configuration"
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
          name="Raised for NP"
          placeholder="Raised for NP"
          title="Raised for NP"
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
            name="Raised for Configuration"
            placeholder="Raised for Configuration"
            title="Raised for Configuration"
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
          name="issueType"
          placeholder="Issue Type"
          title="Issue Type"
          value={createTicketData?.issueType}
          options={issueTypeOptions}
          className=""
          onChange={(selectedOption) =>
            issueSubTypeOptions[selectedOption.id]
              ? setCreateTicketData({
                  ...createTicketData,
                  issueType: selectedOption,
                  issueSubType: null,
                })
              : setCreateTicketData({
                  ...createTicketData,
                  issueType: selectedOption,
                  issueSubType: "NA",
                })
          }
          validationType="dropDown"
          validateSelf={true}
          error={error}
          required={true}
          errorMessage="Please select issue type."
        />

        {/* issue sub type */}
        <DropdownInput
          name="issueSubType"
          placeholder="Issue Sub-Type"
          title="Issue Sub-Type"
          value={createTicketData?.issueSubType}
          options={issueSubTypeOptions[createTicketData?.issueType?.id]}
          className=""
          required={true}
          isDisabled={
            issueSubTypeOptions[createTicketData?.issueType?.id] ? false : true
          }
          onChange={(selectedOption) =>
            setCreateTicketData({
              ...createTicketData,
              issueSubType: selectedOption,
            })
          }
        />

        <DropdownInput
          name="API_call"
          placeholder="API Call"
          title="API Call"
          value={createTicketData?.apiCall}
          options={apiCallOptions}
          className=""
          onChange={(selectedOption) =>
            setCreateTicketData({
              ...createTicketData,
              apiCall: selectedOption,
            })
          }
          error={error}
          required={true}
          errorMessage="Please select issue API Call."
        />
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

export default CreateTicketProduction;
