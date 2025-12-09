import CloseIcon from "../icons/CloseIcon";
import SubmitBtn from "../submitBtn";
import { tailwindClasses } from "./tailwindClasses";
import { useMemo } from "react";

const JsonViewerModal = ({
  title = "Information",
  setShowInformationPopUp,
  jsonData = {},
}) => {
  const handleClosePopup = () => {
    setShowInformationPopUp(false);
  };

  // Memoize pretty-printed JSON string to avoid recomputing on every render
  const prettyJson = useMemo(() => {
    try {
      if (typeof jsonData === "string") {
        try {
          return JSON.stringify(JSON.parse(jsonData), null, 2);
        } catch (e) {
          return jsonData;
        }
      }
      return JSON.stringify(jsonData, null, 2);
    } catch (err) {
      return String(jsonData);
    }
  }, [jsonData]);

  return (
    <div className={tailwindClasses.wrapper}>
      <div className={tailwindClasses.subWrapper}>
        <div className={tailwindClasses.modal}>
          <div className={tailwindClasses.box}>
            <div className={tailwindClasses.title}>{title}</div>
            <div
              className="ml-1 cursor-pointer shrink-0"
              onClick={handleClosePopup}
            >
              <CloseIcon />
            </div>
          </div>
          <div className={tailwindClasses.content}>
            <div className="list-style overflow-auto">
              {/* Render jsonData as pretty-printed JSON. Handles objects or JSON strings. */}
              <pre className="whitespace-pre-wrap font-mono text-sm text-gray-800">
                <code>{prettyJson}</code>
              </pre>
            </div>
          </div>

          <div className={tailwindClasses.btnWrapper}>
            <SubmitBtn
              type="button"
              name="Close"
              className="button-outline px-2 min-w-[240px]"
              onClickFunc={handleClosePopup}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default JsonViewerModal;
