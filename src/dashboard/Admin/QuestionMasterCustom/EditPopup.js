import { useState } from "react";
import DropdownInput from "../../../common/FormsFields/DropdownInput";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";

const EditPopup = ({
  popupData,
  close,
  listingHandler,
  optionMaster,
  responseOption,
}) => {
  const [questions, setQuestions] = useState({
    question_id: popupData?.question_id,
    title: popupData?.title,
    response_type: responseOption.filter(
      (item) => item.value == popupData.response_type
    )[0],
    option_master: optionMaster.filter(
      (item) => item.value == popupData.option_master
    )[0],
    options: popupData?.options,
    status: popupData?.status,
  });
  const [error, setError] = useState(false);

  const handleInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setQuestions({ ...questions, [name]: value });
  };
  const handleSubmit = async () => {
    setError(false);
    if (questions.title && questions.response_type) {
      const payload = {
        title: questions.title,
        question_id: questions.question_id,
        response_type: questions.response_type.value,
        option_master: questions.option_master.value,
        options: questions?.options,
        status: popupData.status,
      };
      const data = await apiCallPost(URLS.POST_QUESTION_UPDATE, payload, true);
      if (data?.data?.status === "success") {
        listingHandler();
        close();
      }
    } else {
      setError(true);
    }
  };
  return (
    <div className="relative w-full  max-h-full">
      <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
        <div className="p-2 space-y-2">
          <TextInput
            label="title"
            name="title"
            type="text"
            validationType="text"
            value={questions.title}
            onChange={(e) => {
              handleInput(e);
            }}
            error={error}
            errorMessage="Please enter valid input"
          />
          <DropdownInput
           title ="Resonse Options"
            options={responseOption}
            placeholder={"Resonse Options"}
            onChange={(selectedOption) =>
              setQuestions({
                ...questions,
                response_type: selectedOption,
              })
            }
            validateSelf={true}
            errorMessage="Please select status"
            value={questions.response_type}
          />
          <DropdownInput
            title="Option Master"
            options={optionMaster}
            placeholder={"Option Master"}
            onChange={(selectedOption) =>
              setQuestions({
                ...questions,
                option_master: selectedOption,
              })
            }
            validateSelf={true}
            errorMessage="Please select option master"
            value={questions.option_master}
          />
          <TextInput
            label="Enter options"
            name="options"
            type="text"
            validationType="text"
            value={questions.options}
            onChange={(e) => handleInput(e)}
            error={error}
            errorMessage="Please enter options"
          />
        </div>
        <button className="m-3" onClick={() => handleSubmit()}>
          SAVE
        </button>
      </div>
    </div>
  );
};

export default EditPopup;
