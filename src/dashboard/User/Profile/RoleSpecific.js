import { Accordion } from "flowbite-react";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import swal from "sweetalert";
import BouncyLoader from "../../../common/BouncyLoader";
import CheckboxInput from "../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import { ToastSucessMsg } from "../../../common/ToastMessages";
import DeleteIcon from "../../../common/icons/DeleteIcon";
import RadioInactive, { RadioActive } from "../../../common/icons/RadioBox";
import VerifiedTickIcon from "../../../common/icons/VerifiedTickIcon";
import SubmitBtn from "../../../common/submitBtn";
import { PermissionContext } from "../../../context/roleAccessPermissions/accessContext";
import { apiCallPost } from "../../../utils/api";
import { checkValidation } from "../../../utils/common";
import { URLS } from "../../../utils/endpoints";

const RoleSpecific = ({
  getRoleSpecific,
  roleSpecificData,
  organisationID,
  updateOrgName,
  getTabData,
}) => {
  const [accordionData, setAccordionData] = useState([]);
  const [showMsg, setShowMsg] = useState("");
  const [showHeading, setShowHeading] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  const permission =
    useContext(PermissionContext)?.accessPermissions?.["manage-profile"];
  const navigate = useNavigate();
  useEffect(() => {
    callInitialRoleAPI();
  }, []);

  useEffect(() => {
    setAccordionData(roleSpecificData);
  }, [roleSpecificData]);

  const callInitialRoleAPI = async () => {
    setLoading(true);
    await getRoleSpecific(false);
    setLoading(false);
  };

  const optionRenderer = (opt = []) => {
    let optionArray = [];
    opt?.forEach((data) => {
      if (data) {
        let obj = {
          value: data,
          label: data,
        };
        optionArray.push(obj);
      }
    });
    return optionArray;
  };

  const changeHandler = (value, index, parentIndex) => {
    let getValues = [...accordionData];
    getValues[parentIndex].questions_response[index].response = [value];
    setAccordionData(getValues);
  };

  const changeHandlerMulti = (dataSet, index, parentIndex) => {
    let getVal = [];
    dataSet.map((item) => {
      getVal.push(item.value);
    });
    let getValues = [...accordionData];
    getValues[parentIndex].questions_response[index].response = getVal;
    setAccordionData(getValues);
  };

  const checkHandler = (value, index, parentIndex, name) => {
    let getValues = [...accordionData];
    let getVal = getValues[parentIndex].questions_response[index].response;
    if (value) {
      getVal.push(name);
      setAccordionData(getValues);
    } else {
      let getData = getVal.filter((val) => val != name);
      getValues[parentIndex].questions_response[index].response = getData;
      setAccordionData(getValues);
    }
  };

  const submitHandler = async (item, index) => {
    const error = validateButton(index);
    if (!error) {
      let dataSet = [];
      item.questions_response.map((data) => {
        let orgRes = [];
        data.response.map((res) => {
          orgRes.push(res.trim());
        });
        let obj = {
          role_question_id: data.role_question_id,
          response: orgRes,
        };
        dataSet.push(obj);
      });
      let res = await apiCallPost(URLS.SAVE_ROLE_SPECIFIC_INFO, {
        responses: dataSet,
      });
      if (res.status === 200) {
        setIsSuccess(true);
        setShowMsg(res.data.data.message);
        setShowHeading("Submitted successfully!");
        getRoleSpecific();
        getTabData(2);
      }
    }
  };

  const validateButton = (index) => {
    let errorPresent = false;
    let dataSet = [...accordionData];
    dataSet[index].questions_response.forEach((field) => {
      if (field.response_type == 1 || field.response_type == 5) {
        if (!field?.response[0]?.length) {
          errorPresent = true;
        }
      } else if (checkValidation("name", field.response[0])) {
        errorPresent = true;
      }
    });

    return errorPresent;
  };

  const deleteHandler = async (roleName, id, organisation_role_id, item) => {
    swal({
      text: `Are you sure you want to delete "${roleName}" role?`,
      buttons: {
        no: {
          text: "No",
          value: false,
        },
        yes: {
          text: "Yes, Delete",
          value: true,
        },
        closeModal: true,
      },
    }).then(async (isDelete) => {
      if (isDelete === true) {
        let roleQuestionId = [];
        item.questions_response?.map((question) => {
          roleQuestionId.push(question.role_question_id);
        });
        let res = await apiCallPost(URLS.DELETE_ROLE_SPECIFIC, {
          role_id: id,
          organisation_role_id: organisation_role_id,
          organisation_id: organisationID,
          role_question_ids: roleQuestionId,
        });
        if (res.status === 200) {
          getRoleSpecific();
          updateOrgName();
          getTabData(2);
          setIsSuccess(true);
          setShowMsg(res.data.data.message);
          setShowHeading("Deleted successfully!");
        }
      }
    });
  };
  return (
    <div className="grid gap-x-24p gap-y-22p roleSpecific">
      <Accordion className="gap-12p flex flex-col border-0">
        <div className="font-bold text-base text-colorLightBlack mb-24p">
          Role Specific Information
        </div>
        {loading ? (
          <div className="mb-24p py-[100px]">
            <BouncyLoader fullpage={false} />
          </div>
        ) : (
          accordionData.map((item, parentIndex) => (
            <Accordion.Panel key={parentIndex}>
              <Accordion.Title
                id={`sec-title-${item.role_name}`}
                className="border border-solid border-colorGreyLight bg-colorWhite px-12p md:px-24p py-1 rounded accordianTitle"
              >
                <div className="font-bold text-sm text-colorGrey flex justify-between items-center">
                  {item.role_name}
                  {item.incomplete_count > 0 ? (
                    <span className="w-20p h-20p bg-bgDarkYellow inline-block text-center text-colorWhite rounded-full text-sm font-bold mr-10p lg:mr-[42px] flex-shrink-0">
                      {item.incomplete_count}
                    </span>
                  ) : null}
                  {permission?.roleSpecific == 1 ? (
                    item.progress_enable ? (
                      <span className=" cursor-default">
                        <button
                          type="button"
                          // target="_top"
                          className="text-sm text-colorDarkBlue font-bold lg:w-10 w-5 md:w-8 flex justify-between mr-10p lg:mr-[42px]"
                          disabled={item.progress_enable_button ? false : true}
                          // onClick={() => navigate("/integration")}
                          onClick={() => navigate("/integration-create-plan")}
                        >
                          Proceed <VerifiedTickIcon />
                        </button>
                      </span>
                    ) : null
                  ) : null}
                </div>
              </Accordion.Title>
              <Accordion.Content
                id={`sec-con-${parentIndex}`}
                className="border border-solid border-colorGreyLight shadow-grey bg-colorWhite px-12p md:px-24p py-1 mt-[-20px] border-t-0 rounded-bl rounded-br"
              >
                {item.questions_response.length ? (
                  <>
                    <div className="grid gap-x-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                      {item.questions_response.map((field, key) => {
                        if (field.response_type == 1) {
                          return (
                            <div className="relative" key={key}>
                              <DropdownInput
                                title={field?.title}
                                value={{
                                  label: field.response[0],
                                  value: field.response[0],
                                }}
                                onChange={(e) =>
                                  changeHandler(e?.value, key, parentIndex)
                                }
                                options={optionRenderer(field?.options)}
                                className="selectOption"
                                placeholder={field?.title}
                                required
                                validateSelf={true}
                                isMulti={false}
                                isDisabled={!item?.can_submit}
                              />
                            </div>
                          );
                        } else if (field.response_type == 8) {
                          return (
                            <div className="relative" key={key}>
                              <DropdownInput
                                title={field?.title}
                                value={optionRenderer(field.response)}
                                onChange={(e) =>
                                  changeHandlerMulti(e, key, parentIndex)
                                }
                                options={optionRenderer(field?.options)}
                                className="selectOption"
                                placeholder={field?.title}
                                isOptionDisabled={() =>
                                  field?.max_response &&
                                  field.response?.length >= field?.max_response
                                }
                                chips={true}
                                isMulti={true}
                                required
                                validateSelf={true}
                                isDisabled={!item?.can_submit}
                              />
                            </div>
                          );
                        } else if (field.response_type == 0) {
                          return (
                            <TextInput
                              key={key}
                              label={field?.title}
                              name="name"
                              value={field?.response[0]}
                              onChange={(e) =>
                                changeHandler(e.target.value, key, parentIndex)
                              }
                              required={true}
                              className=""
                              validationType="name"
                              errorMessage="This field is required."
                              disable={!item?.can_submit}
                            />
                          );
                        } else if (field.response_type == 4) {
                          return (
                            <TextInput
                              key={key}
                              label={field?.title}
                              name="name"
                              value={field?.response[0]}
                              onChange={(e) =>
                                changeHandler(e.target.value, key, parentIndex)
                              }
                              required={true}
                              className=""
                              validationType="name"
                              errorMessage="This field is required."
                              disable={!item?.can_submit}
                            />
                          );
                        } else if (field.response_type == 2) {
                          return (
                            <div key={key} className="mb-24p">
                              <div className="text-xs mb-4p font-bold text-colorGrey/80">
                                {field?.title}
                              </div>
                              <div className="flex gap-1">
                                {field?.options.map((options, i) => (
                                  <CheckboxInput
                                    className="flex cursor-pointer text-sm form-check-input mb-0"
                                    name={options}
                                    key={i}
                                    label={options}
                                    checked={field.response.includes(options)}
                                    onChange={(e) => {
                                      checkHandler(
                                        e.target.checked,
                                        key,
                                        parentIndex,
                                        e.target.name
                                      );
                                    }}
                                  />
                                ))}
                              </div>
                            </div>
                          );
                        } else if (field.response_type == 3) {
                          return (
                            <div key={key} className="radio-w-title mb-24p">
                              <div className="text-xs mb-4p font-bold text-colorGrey/80">
                                {field?.title}
                              </div>
                              <div className="flex gap-1">
                                {field?.options.map((options, index) => (
                                  <div key={index} className="relative text-sm">
                                    <input
                                      type="radio"
                                      id={`radio_${field?.role_question_id}_${index}`}
                                      name={field?.role_question_id}
                                      onChange={() =>
                                        changeHandler(options, key, parentIndex)
                                      }
                                      checked={field.response.includes(options)}
                                    />
                                    <label
                                      htmlFor={`radio_${field?.role_question_id}_${index}`}
                                    >
                                      <RadioInactive />
                                      <RadioActive /> {options}
                                    </label>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        }
                      })}
                    </div>
                    <div className="grid gap-24p grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                      {permission?.roleSpecific == 1 ? (
                        <SubmitBtn
                          type="button"
                          name="Submit"
                          className={
                            item?.can_submit === false
                              ? "disable"
                              : validateButton(parentIndex) && "disable"
                          }
                          onClickFunc={() =>
                            item?.can_submit === false
                              ? null
                              : submitHandler(item, parentIndex)
                          }
                        />
                      ) : null}
                      {permission?.roleSpecificDelete == 1 ? (
                        item.delete_enable ? (
                          <button
                            type="button"
                            className="border border-solid border-colorGreyLight w-44p h-44p flex items-center justify-center rounded"
                            onClick={() =>
                              deleteHandler(
                                item.role_name,
                                item.role_id,
                                item.organisation_role_id,
                                item
                              )
                            }
                          >
                            <DeleteIcon />
                          </button>
                        ) : null
                      ) : null}
                    </div>
                  </>
                ) : null}
              </Accordion.Content>
            </Accordion.Panel>
          ))
        )}
      </Accordion>
      {showMsg && (
        <ToastSucessMsg
          msgData={showMsg}
          isSuccess={isSuccess}
          setState={setShowMsg}
          heading={showHeading}
        />
      )}
    </div>
  );
};

export default RoleSpecific;
