import React, { useEffect, useRef, useState } from "react";
import CloseIcon from "../icons/CloseIcon";
import UploadIcon from "../icons/UploadIcon";

import ReactCrop, {
  centerCrop,
  convertToPixelCrop,
  makeAspectCrop,
} from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";
import swal from "sweetalert";
import SubmitBtn from "../submitBtn";
import { CropBox } from "./styled";
import { imgPreview } from "./utils";

const ImageCrop = ({
  closePopup,
  title = "Profile",
  setCroppedImage = () => {},
  removePic = () => {},
  previousImage,
  MIN_DIMENSION = 130,
  minDimensionError = "Image must be atleast 130 x 130 pixels.",
  ASPECT_RATIO = 1,
  maxFileSize = 102400,
  maxFileError = "The file size is large, please upload max 100kb file",
}) => {
  // State variables for managing form data and error handling
  const [editMode, setEditMode] = useState(false);
  const [crop, setCrop] = useState();
  const imageEl = useRef();
  const inputEl = useRef();
  const [src, setSrc] = useState();

  useEffect(() => {
    // Disable scrolling
    document.body.classList.add("overflow-hidden");
    return () => {
      // Enable scrolling
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  // Function to render image
  const renderImage = (e) => {
    const file = e.target.files[0];
    const currentFileName = file?.name;
    const patternMatch = currentFileName?.match(/\.(.+)$/)[1];
    if (!file?.type?.includes("image") || patternMatch?.indexOf(".") !== -1) {
      inputEl.current.value = "";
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
    if (file && file?.size <= maxFileSize) {
      // Check file size
      if (e.target.files && e.target.files.length > 0) {
        // Check if file is selected
        setEditMode(true);
        setCrop(undefined);
        const reader = new FileReader();
        reader.addEventListener("load", () => {
          const imageElement = new Image();
          const imageUrl = reader.result?.toString() || "";
          imageElement.src = imageUrl;

          imageElement.addEventListener("load", (e) => {
            const { naturalWidth, naturalHeight } = e.currentTarget;
            if (naturalHeight < MIN_DIMENSION || naturalWidth < MIN_DIMENSION) {
              inputEl.current.value = "";
              swal({
                text: minDimensionError,
                buttons: {
                  yes: {
                    text: "Ok",
                    value: true,
                  },
                  closeModal: true,
                },
              });
              return setSrc("");
            }
          });

          setSrc(imageUrl);
        });
        reader.readAsDataURL(e.target.files[0]);
      }
    } else {
      inputEl.current.value = "";
      swal({
        text: maxFileError,
        buttons: {
          yes: {
            text: "Ok",
            value: true,
          },
          closeModal: true,
        },
      });
    }
  };

  // Function to submit image
  const submit = async () => {
    const image = imageEl.current;
    const preview = await imgPreview(
      image,
      convertToPixelCrop(crop, image.width, image.height)
    );
    setCroppedImage(preview);
    closePopup();
  };

  // Function to handle image load
  const onImageLoad = (e) => {
    const { width, height } = e.currentTarget; // Get image dimensions
    const _crop = makeAspectCrop(
      {
        width: 80,
        unit: "%",
      },
      ASPECT_RATIO,
      width,
      height
    );
    const centeredCrop = centerCrop(_crop, width, height); // Center crop image
    setCrop(centeredCrop);
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] bg-[#000000] bg-opacity-60">
      <div className="max-w-[90%] md:max-w-[514px] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full">
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p mb-20p">
            <div className="font-bold text-xl text-colorLightBlack">
              {title}
            </div>
            <div className="cursor-pointer" onClick={() => closePopup()}>
              <CloseIcon />
            </div>
          </div>
          {/* for scroll add this class: overflow-y-auto flex-auto */}
          <div
            className={`px-24p pt-4p pb-4p relative overflow-x-hidden overflow-y-auto flex-auto`}
          >
            <div className="text-sm font-normal text-colorDarkGrey">
              <div className=" relative mb-6p">
                <div className=" flex items-center gap-4p rounded-[4px] border border-colorLightBlue/[0.7] border-dashed text-xs font-bold color-colorLightBlack py-[9px] px-12p cursor-pointer">
                  <UploadIcon /> Click to Upload
                </div>
                <input
                  className=" absolute z-10 left-0 right-0 bottom-0 top-0 opacity-0"
                  type="file"
                  ref={inputEl}
                  onChange={(e) => renderImage(e)}
                  accept="image/*"
                />
              </div>

              <span className="block">Format- .jpeg/.png</span>
              <span className="block">
                File size should be within 100 Kb. File name
              </span>
              <span className="block">
                should not contain more than one dot (.)
              </span>
            </div>
            {!editMode ? (
              previousImage && (
                <div className="mt-20p max-w-[300px] mx-auto text-center">
                  <img className="rounded-full" src={previousImage} alt="" />
                </div>
              )
            ) : (
              <CropBox className=" text-center mt-20p">
                {src && (
                  <ReactCrop
                    crop={crop}
                    onChange={(pixelCrop, percentCrop) => setCrop(percentCrop)}
                    aspect={ASPECT_RATIO}
                    circularCrop
                    keepSelection
                    minWidth={MIN_DIMENSION}
                  >
                    <img src={src} ref={imageEl} alt="" onLoad={onImageLoad} />
                  </ReactCrop>
                )}
              </CropBox>
            )}
          </div>
          <div className="p-24p pt-20p flex justify-center">
            <div className="w-full mx-[10px] md:w-1/2">
              {editMode ? (
                <SubmitBtn
                  type="button"
                  name={"Upload"}
                  className={`${!crop && "disable"} button w-full`}
                  onClickFunc={() => submit()}
                />
              ) : (
                previousImage && (
                  <SubmitBtn
                    type="button"
                    name={"Remove"}
                    className={` button w-full`}
                    onClickFunc={() => {
                      removePic();
                      closePopup();
                    }}
                  />
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCrop;
