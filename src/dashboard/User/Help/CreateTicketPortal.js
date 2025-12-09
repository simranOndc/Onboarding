import { useState } from "react";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import FileUpload from "../../../common/FormsFields/FileUpload/FileUpload";
import TextArea from "../../../common/FormsFields/TextArea/TextArea";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import SubmitBtn from "../../../common/submitBtn";
import { fileCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";

const CreateTicketPortal = ({ setIsSuccess, setShowMsg }) => {
  const [createTicketData, setCreateTicketData] = useState({});
  const [error, setError] = useState(false);

  // Form Dropdown values
  const subCategoriesOption = [
    { value: "Bug", label: "Bug" },
    { value: "Task", label: "Task" },
  ];

  const issueTypeOtions = [
    { value: "Log In", label: "Log In" },
    { value: "Home", label: "Home" },
    { value: "Integrations", label: "Integrations" },
    { value: "Compliance", label: "Compliance" },
    { value: "Operational ", label: "Operational " },
    { value: "Excellence", label: "Excellence" },
    { value: "Search on Network", label: "Search on Network" },
    { value: "Resources", label: "Resources" },
    { value: "Messages", label: "Messages" },
    { value: "Notifications", label: "Notifications" },
    { value: "Help & Support", label: "Help & Support" },
    { value: "General", label: "General" },
  ];

  const issueSubTypeOptions = [
    {
      value: "Unable to view related details",
      label: "Unable to view related details",
    },
    {
      value: "Unable to perform related action",
      label: "Unable to perform related action",
    },
    { value: "User credential issue", label: "User credential issue" },
    { value: "User access issue", label: "User access issue" },
    {
      value: "Feedback/Suggestion/Improvement ",
      label: "Feedback/Suggestion/Improvement ",
    },
    { value: "Others", label: "Others" },
  ];

  // ends

  // handle form text/date input
  const changeHandler = (name, value) => {
    setCreateTicketData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  // check required fields filled or not
  const checkDisable = () => {
    let isValid;
    if (
      !!createTicketData?.subCategory?.value &&
      !!createTicketData?.issueType?.value &&
      (createTicketData?.issueType?.value !== "General" ||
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
    formData.append("ticket_category", "portal-support");
    formData.append(
      "ticket_sub_category",
      createTicketData?.subCategory?.value
    );
    formData.append("summary", createTicketData?.summary);
    formData.append("attachment", createTicketData?.attachment || null);
    formData.append("np", 20);
    formData.append(
      "message",
      `Ticket-Category: Portal Support <br> 
    Sub-Category: ${createTicketData?.subCategory?.value} <br> 
    Issue-Type: ${createTicketData?.issueType?.value} <br> 
    ${
      createTicketData?.issueSubType?.value
        ? "Issue-Sub-Type: " + createTicketData?.issueSubType?.value + "<br>"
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
      setCreateTicketData({
        issueType: {},
        issueSubType: {},
      });
      setIsSuccess(true);
      setShowMsg(msg);
    }
  };

  return (
    <div className="border border-colorLightGrey rounded-[20px] p-12p md:p-24p ">
      <div className="font-bold text-base text-colorLightBlack mb-24p">
        Please fill the below details to Create Portal Support Ticket
      </div>
      {/* subcategory */}
      <DropdownInput
        name="subCategory"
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
      <div className="grid gap-x-12p grid-cols-1 md:grid-cols-2">
        {/* Issue type */}
        <DropdownInput
          name="issueType"
          placeholder="Issue Type"
          title="Issue Type"
          value={createTicketData?.issueType}
          options={issueTypeOtions}
          className=""
          onChange={(selectedOption) =>
            selectedOption !== "General"
              ? setCreateTicketData({
                  ...createTicketData,
                  issueType: selectedOption,
                  issueSubType: "NA",
                })
              : setCreateTicketData({
                  ...createTicketData,
                  issueType: selectedOption,
                  issueSubType: null,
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
          options={issueSubTypeOptions}
          className=""
          required={true}
          isDisabled={
            createTicketData?.issueType?.value === "General" ? false : true
          }
          onChange={(selectedOption) =>
            setCreateTicketData({
              ...createTicketData,
              issueSubType: selectedOption,
            })
          }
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

export default CreateTicketPortal;
