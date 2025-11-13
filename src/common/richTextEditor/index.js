import React from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const RichTextEditor = ({ setValue = () => {}, value }) => {
  // Rich text editor component
  const handleChange = (content) => {
    setValue(content);
  };

  const modules = {
    toolbar: {
      container: [[{ list: "ordered" }, { list: "bullet" }]], // Add list options in toolbar
    },
  };
  return (
    <div>
      {/* Rich text editor component */}
      <ReactQuill
        value={value}
        onChange={handleChange}
        modules={modules}
      />{" "}
    </div>
  );
};

export default RichTextEditor;
