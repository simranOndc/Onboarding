import { useEffect, useRef, useState } from "react";
import DownloadIcons from "../../icons/DownloadIcons";
import UploadIcon from "../../icons/UploadIcon";
import { FileUploadInput } from "./FileuploadStyled";
import FilePreview from "./FileReview";
import { ToastMessages } from "../../ToastMessages";
import CloseIcon from "../../icons/CloseIcon";

// for error  upload-error
const FileUpload = ({
  imageHandler = () => {},
  multiple = false,
  maxFile = 2,
  accept = "",
  id,
  label,
  formatCriteria = "PDF, Max size 50 MB",
  initialSelectedFile = [], // {fileimage : "", filename: "", filesize: "", filetype: "application/pdf"}
  disable,
  maxSize,
  required = false,
  className,
  showHeading = true,
  // defaultIcon,
  reset = 0, //pass reset count on every other reset (eg. first reset = 1, second reset = 2)
  deleteIcon = true,
  downloadIcon = false,
  hideField = false,
  subFormatCriteria = "",
}) => {
  const [files, setFiles] = useState(initialSelectedFile);
  const [selectedFile, setSelectedFile] = useState(initialSelectedFile);
  const [hideInput, setHideInput] = useState(false);
  const [viewerFile, setViewerFile] = useState(null); // 🔹 for inline viewer
  const inputEL = useRef();

  useEffect(() => {
    if (initialSelectedFile.length == 0) {
      setSelectedFile(initialSelectedFile);
      setFiles([]);
    }
  }, [initialSelectedFile]);

  useEffect(() => {
    if (reset) {
      setSelectedFile([]);
      if (inputEL?.current?.value) {
        inputEL.current.value = "";
      }
    }
  }, [reset]);

  const filesizes = (bytes, decimals = 2) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
  };
  useEffect(() => {
    setHideInput(false, selectedFile.length);
    if (multiple && selectedFile.length === maxFile) {
      setHideInput(true);
    }
    if (!multiple && selectedFile.length === 1) {
      setHideInput(true);
    }
    if (hideField) {
      setHideInput(true);
    }
  }, [selectedFile, hideField]);

  const InputChange = (e) => {
    let images = [...files];
    if (maxSize) {
      let totalSize = 0;
      for (let i = 0; i < e.target.files.length; i++) {
        // const currentFileName = e.target.files[i]?.name;
        // const patternMatch = currentFileName?.match(/\.(.+)$/)[1];
        totalSize += e.target.files[i].size;
        if (
          !accept.includes(e.target.files[i].type)
          //  || patternMatch?.indexOf(".") !== -1
        ) {
          inputEL.current.value = "";
          ToastMessages(`File not supported`, true);
          return;
        }
      }
      if (totalSize > maxSize) {
        inputEL.current.value = ""; //removing value explicitly as file is getting stored in input.
        const maxSizeName = filesizes(maxSize);
        ToastMessages(
          `The file size is large, please upload max ${maxSizeName} file`,
          true
        );
        return;
      }
    }
    if (
      e.target.files.length + selectedFile.length <= maxFile &&
      selectedFile.length < maxFile
    ) {
      for (let i = 0; i < e.target.files.length; i++) {
        images.push(e.target.files[i]);
        let reader = new FileReader();
        let file = e.target.files[i];
        reader.onloadend = () => {
          setSelectedFile((preValue) => {
            return [
              ...preValue,
              {
                filename: e.target.files[i].name,
                filetype: e.target.files[i].type,
                fileimage: reader.result,
                filesize: filesizes(e.target.files[i].size),
                url: URL.createObjectURL(file), // 🔹 local preview
              },
            ];
          });
        };
        if (e.target.files[i]) {
          reader.readAsDataURL(file);
        }
      }
      imageHandler(images);
      setFiles(images);
    } else {
      alert(`You can Select max ${maxFile} & min 1 File`);
    }
  };
  const deleteFile = async (i) => {
    ToastMessages(
      "Are you sure you want to remove this file?",
      false,
      "",
      "No",
      "Yes"
    ).then(async (value) => {
      if (value === true) {
        let getFiles = [...selectedFile];
        let getFilesOrg = [...files];
        getFiles.splice(i, 1);
        getFilesOrg.splice(i, 1);
        setSelectedFile(getFiles);
        setFiles(getFilesOrg);
        imageHandler(getFilesOrg);
      }
    });
  };

  return (
    <FileUploadInput className={`${className} ondc-fileupload`}>
      {showHeading ? (
        <div className="text-sm font-bold mb-[6px] uploadLabel">
          <span>Attachments</span>
          <span className="block text-sm font-normal text-[#838383]">
            {label} {required ? <sup className="ondc-required"> *</sup> : ""}
          </span>
        </div>
      ) : (
        ""
      )}
      {
        <div>
          <div
            className={`${disable && "disable"}  gap-[8px] 
         
            `}
          >
            <div className="flex flex-col">
              {!hideInput && (
                <div className="ondc-fileupload-file rounded-[4px] border border-dashed border-[#BBD6EB]">
                  <div className="py-[9px] px-[10px] flex items-center relative text-xs font-bold color-colorLightBlack">
                    <input
                      type="file"
                      name="ondcfileupload"
                      className="absolute top-0 left-0 bottom-0 right-0 z-10 opacity-0 cursor-pointer"
                      onChange={InputChange}
                      multiple={multiple}
                      accept={accept}
                      id={id}
                      ref={inputEL}
                    />
                    <UploadIcon /> Click to Upload{" "}
                    {required === true ? (
                      <sup className="text-errorColor">*</sup>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
              )}
              {/* Add className "disable" for disable upload   */}
              {formatCriteria && !hideInput && (
                <div
                  className={`${
                    disable && "disable"
                  } ondc-fileupload-info text-xs font-normal color-[#838383] mt-[4px] break-all`}
                >
                  Format : {formatCriteria}
                  <div className="ondc-file-infotext">
                    {subFormatCriteria ||
                      "File name should not contain more than one dot (.)"}
                  </div>
                </div>
              )}
            </div>
            <div className={`flex flex-row flex-wrap gap-[8px] mt-[8px]`}>
              {selectedFile?.length > 0 &&
                selectedFile?.map((item, i) => (
                  <div
                    key={i}
                    className={`ondc-fileupload-file rounded-[4px] flex flex-row flex-wrap w-[200px] bg-[#F1F1F1] p-[6px_4px] flex-shrink-0 ${
                      deleteIcon ? "border border-dashed border-[#BBD6EB]" : ""
                    }`}
                  >
                    <div className="relative flex justify-between items-center w-full pr-[20px]">
                      <div
                        className="text-xs font-bold text-[#1C75BC] w-[156px] cursor-pointer underline text-ellipsis overflow-hidden whitespace-nowrap"
                        title={item?.filename ? item?.filename : item?.name}
                        onClick={() =>
                          setViewerFile(
                            files[i] instanceof Blob ? files[i] : item
                          )
                        }
                      >
                        {item?.filename ? item?.filename : item?.name}
                      </div>
                      {deleteIcon ? (
                        <span
                          className="absolute top-[50%] right-0 mt-[-8px] z-10 cursor-pointer"
                          onClick={() => deleteFile(i)}
                        >
                          <CloseIcon width={16} height={14} className="block" />
                        </span>
                      ) : (
                        ""
                      )}
                      {downloadIcon && item?.url ? (
                        <span className="absolute top-[50%] right-0 mt-[-12px] z-10 cursor-pointer">
                          <a
                            href={item?.url}
                            download={item?.filename}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <DownloadIcons className="block" />
                          </a>
                        </span>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      }
      {/* 🔹 Inline Viewer Modal */}
      {viewerFile && (
        <div
          className="fixed inset-0 w-screen h-screen bg-black/70 flex justify-center items-center z-[1000]"
          onClick={() => setViewerFile(null)}
        >
          <div
            className="relative bg-white p-[12px] max-w-[90%] max-h-[90%] overflow-auto rounded-[10px] w-[570px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex absolute top-[13px] !right-[10px] p-[0_0_4px_4px] bg-[#fff] rounded-[5px]">
              <div className="mr-[10px] cursor-pointer">
                <a
                  href={viewerFile?.url || URL.createObjectURL(viewerFile)}
                  download
                >
                  <DownloadIcons className="block" />
                </a>
              </div>
              <button onClick={() => setViewerFile(null)}>❌</button>
            </div>
            <div className="pr-[24px]">
              {viewerFile?.filename || viewerFile?.name}
            </div>
            <div className="mt-[10px]">
              {/* 🔹 Render the preview based on file type */}
              <FilePreview file={viewerFile} />
            </div>
          </div>
        </div>
      )}
    </FileUploadInput>
  );
};

export default FileUpload;
