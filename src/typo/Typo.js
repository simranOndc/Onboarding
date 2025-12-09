import { React, useState } from "react";

import CheckboxInput from "../common/FormsFields/CheckboxInput/CheckboxInput";
import DropdownInput from "../common/FormsFields/DropdownInput";
import TextInput from "../common/FormsFields/TextInput/TextInput";

import DateInput from "../common/FormsFields/DateInput/DateInput";
import FileUpload from "../common/FormsFields/FileUpload/FileUpload";
import RadioboxInput from "../common/FormsFields/RadioboxInput/RadioboxInput";

const options = [
  { value: "BuyerNP 1", label: "Buyer NP 1" },
  { value: "BuyerNP 2", label: "Buyer NP 2" },
  { value: "BuyerNP 3", label: "Buyer NP 3" },
];

const Typo = () => {
  const [selectedOption, setSelectedOption] = useState(null);

  return (
    <>
      <br />
      <br />
      <div className="container">
        <TextInput
          label="Business Name"
          name="name"
          className=""
          errorMessage="Please enter valid Business Name"
        />
        <TextInput
          label="Business Name"
          name="name"
          validationType="name"
          value="abc@gmal.com"
          className=""
          error={true}
          errorMessage="Please enter valid Business Name"
        />
        <TextInput
          label="Business Name"
          name="name"
          value="Kellton Tech"
          className="disabled"
          errorMessage="Please enter valid Business Name"
        />
        <TextInput
          label="Business Name"
          name="name"
          value="Kellton Tech"
          className=""
          errorMessage="Please enter valid Business Name"
        />

        <div className="relative">
          <DropdownInput
            type="Buyer NP"
            defaultValue={selectedOption}
            onChange={setSelectedOption}
            options={options}
            className="selectOption"
            placeholder="Buyer NP"
          />
          <span className="selectOptionLabel">Role of Organization *</span>
        </div>

        <CheckboxInput
          className="text-base font-normal"
          name="typoCheck"
          label="I want to use the same details provided earlier"
          onChange={() => {}}
        />

        <div className="mb-[30px]"></div>

        <RadioboxInput
          className="text-base font-normal"
          name="Radio"
          label="I want to use the same details provided earlier"
          onChange={() => {}}
        />

        <div className="mb-[30px]"></div>

        <DateInput
          name="Year of Incorporation"
          classParent=""
          disabled={false}
        />

        <div className="mb-[30px]"></div>

        <FileUpload multiple={true} />

        <div className="mb-[30px]"></div>
        <div className="mb-[70px]"></div>
      </div>
    </>
  );
};

export default Typo;
