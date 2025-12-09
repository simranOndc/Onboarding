import { useEffect, useState } from "react";
import Listing from "./Listing";
import { apiCallPost } from "../../../utils/api";
import { URLS } from "../../../utils/endpoints";
import SubmitBtn from "../../../common/submitBtn";
import TextInput from "../../../common/FormsFields/TextInput/TextInput";
import DropdownInput from "../../../common/FormsFields/DropdownInput";

const initialData = {
  title: "",
  response_type: {},
  option_master: {},
  options: "",
  status: { label: "Active", value: 1 },
};

const Questions = () => {
  const [questions, setQuestions] = useState(initialData);
  const [bodyData, setBodyData] = useState([]);
  const [headerData, setHeaderData] = useState([]);
  const [responseOption, setResponseOption] = useState([]);
  const [optionMaster, setOptionMaster] = useState([]);
  const [error, setError] = useState(true);

  useEffect(() => {
    listingHandler();
    dropdownData();
  }, []);

  const dropdownData = async () => {
    const data = await apiCallPost(URLS.GET_QUESTION_DROPDOWN, {}, true);
    setResponseOption(data?.data?.data?.response_type);
    setOptionMaster(data?.data?.data?.option_master);
  };
  const listingHandler = async () => {
    const data = await apiCallPost(URLS.GET_QUESTION_LIST, {}, true);
    if (data?.data?.data) {
      if (data?.data?.data?.header) {
        setHeaderData(data.data.data.header);
      }
      if (data?.data?.status === "success" && data?.data?.data?.list?.length) {
        setBodyData(data.data.data.list);
      }
    }
  };

  const createQuestion = async () => {
    if (validateForm()) {
      const payload = {
        title: questions.title,
        response_type: questions.response_type.value,
        option_master: questions.option_master.value,
        status: questions.status?.value,
        options: questions?.options,
      };
      const data = await apiCallPost(
        URLS.POST_QUESTION_CREATION,
        payload,
        true
      );
      if (data?.data?.status === "success") {
        setQuestions(initialData);
        setError(false);
        listingHandler();
      }
    } else {
      setError(true);
    }
  };

  const handleInput = (e) => {
    setQuestions({
      ...questions,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    let isValid;
    if (
      questions.title &&
      questions.status?.value &&
      questions.response_type?.value &&
      questions.option_master?.value &&
      questions.options
    ) {
      isValid = true;
    } else {
      isValid = false;
    }
    return isValid;
  };

  return (
    <div>
      <div>Questions</div>
      <div className="max-w-screen-sm	">
        <TextInput
          label="Enter title"
          name="title"
          type="text"
          validationType="text"
          value={questions.title}
          onChange={(e) => handleInput(e)}
          error={error}
          errorMessage="Please enter title"
        />
        <DropdownInput
        title ="Select Option Master"
          options={optionMaster}
          placeholder="Select Option Master"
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
        <DropdownInput
         title ="Select Response Type"
          options={responseOption}
          placeholder="Select Response Type"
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
        <TextInput
          label="Enter options"
          name="options"
          type="text"
          validationType="text"
          value={questions.options}
          onChange={(e) => handleInput(e)}
          error={error}
          errorMessage="Please enter a options with comma"
        />
        <DropdownInput
          options={[
            { label: "Active", value: "1" },
            { label: "Inactive", value: "0" },
          ]}
          onChange={(selectedOption) =>
            setQuestions({
              ...questions,
              status: selectedOption,
            })
          }
          validateSelf={true}
          errorMessage="Please select status"
          value={questions.status}
        />
        <SubmitBtn
          type="submit"
          name="Create question"
          className={!validateForm() && "disable"}
          onClickFunc={() => createQuestion()}
        />
      </div>
      <Listing
        bodyData={bodyData}
        listingHandler={listingHandler}
        headerData={headerData}
        optionMaster={optionMaster}
        responseOption={responseOption}
      />
    </div>
  );
};

export default Questions;
