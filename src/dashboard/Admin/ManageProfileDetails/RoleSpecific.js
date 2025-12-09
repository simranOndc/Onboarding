import { Accordion } from "flowbite-react";
import { useEffect, useState } from "react";
import CheckboxInput from "../../../common/FormsFields/CheckboxInput/CheckboxInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import RadioInactive, { RadioActive } from "../../../common/icons/RadioBox";
import { RoleSpecifiction } from "./RoleSpecificStyle";

const RoleSpecific = ({
  getRoleSpecific, // function which fetch roleSpecifi data data in index file
  roleSpecificData, // initial data
}) => {
  const [accordionData, setAccordionData] = useState([]);

  useEffect(() => {
    getRoleSpecific();
  }, []);

  useEffect(() => {
    setAccordionData(roleSpecificData);
  }, [roleSpecificData]);

  const optionRenderer = (opt = []) => {
    let optionArray = [];
    opt.forEach((data) => {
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

  return (
    <RoleSpecifiction>
      <div className="grid gap-x-24p gap-y-22p roleSpecific">
        <Accordion className="gap-12p flex flex-col border-0">
          <div className="font-bold text-base text-colorLightBlack mb-12p">
            Role Specific Information
          </div>
          {accordionData.map((item, parentIndex) => (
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
                </div>
              </Accordion.Title>
              <Accordion.Content
                id={`sec-con-${parentIndex}`}
                className="border border-solid border-colorGreyLight bg-colorWhite px-12p md:px-24p pt-20p pb-1 mt-[-20px] border-t-0 rounded-bl rounded-br"
              >
                {item.questions_response.length ? (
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
                              className="selectOption disable"
                              placeholder={field?.title}
                              required
                              validateSelf={true}
                              isMulti={false}
                            />
                          </div>
                        );
                      } else if (field.response_type == 8) {
                        return (
                          <div className="relative" key={key}>
                            <DropdownInput
                              title={field?.title}
                              value={optionRenderer(field.response)}
                              className="disable"
                              placeholder={field?.title}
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
                            required={true}
                            className="disable"
                            validationType="name"
                            errorMessage="This field is required."
                          />
                        );
                      } else if (field.response_type == 4) {
                        return (
                          <TextInput
                            key={key}
                            label={field?.title}
                            name="name"
                            value={field?.response[0]}
                            required={true}
                            className="disable"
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
                                  className="flex cursor-pointer text-sm form-check-input mb-0 disable"
                                  name={options}
                                  key={i}
                                  label={options}
                                  checked={field.response.includes(options)}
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
                                    checked={field.response.includes(options)}
                                    className="disable"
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
                ) : null}
              </Accordion.Content>
            </Accordion.Panel>
          ))}
        </Accordion>
      </div>
    </RoleSpecifiction>
  );
};

export default RoleSpecific;
