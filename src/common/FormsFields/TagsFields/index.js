import { useEffect, useState } from "react";
import { isEmpty } from "../../../utils/common";
import TextInput from "../TextInput/TextInput";
import CloseIcon from "../../icons/CloseIcon";

function TagsFields({
  index = 1,
  label = "Tags",
  name = "",
  value = [],
  handleChange = () => {},
}) {
  const [tagInput, setTagInput] = useState();
  const [tagsData, setTagsData] = useState();

  useEffect(() => {
    setTagsData(value ? [...value] : []);
  }, [value]);

  const handleKeyPress = (e) => {
    let _tag = [];
    if (!isEmpty(tagsData)) {
      _tag = [...tagsData];
    }
    if (e.key === "Enter") {
      setTagInput("");
      const { value } = e.target;
      _tag.push(value);
      setTagsData([..._tag]);
      handleChange(_tag, index, name);
    }
  };

  const tagDeleteHandler = (idx) => {
    let _tag = [...tagsData];
    _tag.splice(idx, 1);
    setTagsData([..._tag]);
    handleChange(_tag, index, name);
  };

  return (
    <div className="block">
      <div className="w-full">
        <TextInput
          className="mt-2"
          label={label}
          name={name || "tags"}
          value={tagInput || ""}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={(e) => handleKeyPress(e)}
          errorMessage=""
        />
      </div>
      <div className="w-full">
        {tagsData?.length > 0 &&
          tagsData?.map((el, index) => (
            <span
              key={index}
              onClick={() => tagDeleteHandler(index)}
              style={{
                backgroundColor: "rgba(0, 174, 239, 0.1)",
                color: "#00AEEF",
                marginRight: "5px",
              }}
            >
              {el}{" "}
              <span className="cursor-pointer">
                <CloseIcon />
              </span>
            </span>
          ))}
      </div>
    </div>
  );
}

export default TagsFields;
