import { useEffect, useRef, useState } from "react";
import swal from "sweetalert";
import AttachmentIcon from "../../icons/AttachmentIcon";
import DeleteIcon from "../../icons/DeleteIcon";
import DownloadIcons from "../../icons/DownloadIcons";
import UploadIcon from "../../icons/UploadIcon";
import { FileUploadInput } from "./FileuploadStyled";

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
  reset = 0, //pass reset count on every other reset (eg. first reset = 1, second reset = 2)
  deleteIcon = true,
  downloadIcon = false,
  showOnlyLabel = false,
}) => {
  // State variables for managing form data and error handling
  const [files, setFiles] = useState(initialSelectedFile);
  const [selectedFile, setSelectedFile] = useState(initialSelectedFile);
  const [hideInput, setHideInput] = useState(false);
  const inputEL = useRef();
  // Function to handle file upload
  useEffect(() => {
    setSelectedFile([...initialSelectedFile]);
    setFiles([...initialSelectedFile]);
  }, [initialSelectedFile]);
  // Function to handle file upload
  useEffect(() => {
    if (reset) {
      setSelectedFile([]);
      if (inputEL?.current?.value) {
        inputEL.current.value = "";
      }
    }
  }, [reset]);

  // Function to handle file size
  const filesizes = (bytes, decimals = 2) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
  };

  // handling input hide
  useEffect(() => {
    if (multiple && selectedFile.length === maxFile) {
      setHideInput(true);
    } else if (!multiple && selectedFile.length === 1) {
      setHideInput(true);
    } else {
      setHideInput(false);
    }
  }, [selectedFile]);

  // Function to handle input change
  const InputChange = (e) => {
    let images = [...files];
    if (maxSize) {
      let totalSize = 0;
      for (let i = 0; i < e.target.files.length; i++) {
        const currentFileName = e.target.files[i]?.name;
        const patternMatch = currentFileName?.match(/\.(.+)$/)[1];
        totalSize += e.target.files[i].size;
        if (
          !accept.includes(e.target.files[i].type) ||
          patternMatch?.indexOf(".") !== -1
        ) {
          inputEL.current.value = "";
          swal({
            text: `File not supported`,
            buttons: {
              yes: {
                text: "Ok",
                value: true,
              },
              closeModal: true,
            },
          });
          return;
        }
      }
      if (totalSize > maxSize) {
        inputEL.current.value = ""; //removing value explicitly as file is getting stored in input.
        const maxSizeName = filesizes(maxSize);
        swal({
          text: `The file size is large, please upload max ${maxSizeName} file`,
          buttons: {
            yes: {
              text: "Ok",
              value: true,
            },
            closeModal: true,
          },
        });
        return;
      }
    }
    if (
      e.target.files.length + selectedFile.length <= maxFile &&
      selectedFile.length < maxFile
    ) {
      let _selected = [];
      for (let i = 0; i < e.target.files.length; i++) {
        images.push(e.target.files[i]);
        let reader = new FileReader();
        let file = e.target.files[i];
        reader.onloadend = () => {
          _selected.push({
            filename: e.target.files[i].name,
            filetype: e.target.files[i].type,
            fileimage: reader.result,
            filesize: filesizes(e.target.files[i].size),
          });
        };
        if (e.target.files[i]) {
          reader.readAsDataURL(file);
        }
      }
      setSelectedFile(_selected);
      imageHandler(images);
      setFiles(images);
    } else {
      alert(`You can Select max ${maxFile} & min 1 File`);
    }
  };

  // Function to handle file delete
  const deleteFile = async (i) => {
    swal("Are you sure you want to remove this file?", {
      buttons: {
        no: {
          text: "No",
          value: false,
        },
        yes: {
          text: "Yes",
          value: true,
        },
        closeModal: true,
        defeat: false,
      },
    }).then(async (value) => {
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

  /* Add className "disable" for disable upload , for error upload-error  */

  return (
    <FileUploadInput className={`${className} ondc-fileupload`}>
      {showHeading ? (
        <div className="text-sm font-bold mb-[6px] uploadLabel">
          {!showOnlyLabel && <span>Attachments</span>}
          <span className="block text-sm font-normal text-[#838383]">
            {label} {required ? <sup className="ondc-required"> *</sup> : ""}
          </span>
        </div>
      ) : (
        ""
      )}
      <div className={` flex flex-wrap flex-col gap-[8px]`}>
        {!hideInput && (
          <div
            className={`ondc-fileupload-file rounded-[4px] border border-colorLightBlue/[0.7] border-dashed ${
              disable && "disable"
            }`}
          >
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
              {required === true ? <sup className="text-colorRed">*</sup> : ""}
            </div>
          </div>
        )}
        {selectedFile?.length > 0 &&
          selectedFile?.map((item, i) => (
            <div
              key={i}
              className={` ondc-fileupload-file rounded-[4px] border border-colorLightBlue/[0.7] border-dashed w-full`}
            >
              <div className="py-[6px] pl-[10px] pr-[50px] flex items-center relative min-h-[42px]">
                <AttachmentIcon className="shrink-0" />
                <div
                  className={`${
                    disable && "opacity-50"
                  } ml-6p text-xs font-bold text-colorLightBlack text-ellipsis overflow-hidden whitespace-nowrap`}
                  title={item.filename ? item.filename : item.name}
                >
                  {item.filename ? item.filename : item.name}
                </div>
                {deleteIcon ? (
                  <span
                    className={`${
                      disable && "disable"
                    } absolute top-[50%] right-[10px] mt-[-12px] z-10 cursor-pointer`}
                    onClick={() => deleteFile(i)}
                  >
                    <DeleteIcon className="block" />
                  </span>
                ) : (
                  ""
                )}
                {downloadIcon && item?.url ? (
                  <a href={item?.url} download={item?.filename}>
                    <span className="absolute top-[50%] right-[10px] mt-[-12px] z-10 cursor-pointer">
                      <DownloadIcons className="block" />
                    </span>
                  </a>
                ) : (
                  ""
                )}
              </div>
            </div>
          ))}
      </div>

      {/* Add className "disable" for disable upload   */}
      {formatCriteria && (
        <div
          className={`${
            disable && "disable"
          } ondc-fileupload-info text-xs font-normal color-[#838383] mt-[4px]`}
        >
          Format : {formatCriteria}
          <div className="ondc-file-infotext">
            File name should not contain more than one dot (.)
          </div>
        </div>
      )}
    </FileUploadInput>
  );
};

export default FileUpload;
