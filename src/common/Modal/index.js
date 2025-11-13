import React from "react";

const Modal = ({ isShowModal, children, setShowModal, title }) => {
  return (
    <div
      className="popup"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: isShowModal ? "flex" : "none",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 99999,
      }}
    >
      <div className="inner-box rounded-[20px] shadow-lightGrey bg-colorWhite top-0 whitespace-nowrap right-0 transform-none relative max-w-[90%] md:max-w-[534px] m-auto max-h-[92%] min-w-[300px] md:min-w-[514px]">
        <div className="flex items-start justify-between p-1 border-b rounded-t dark:border-gray-600">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
          <button
            type="button"
            className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-2 h-2 ml-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
            onClick={setShowModal}
          >
            <svg
              className="w-1 h-1"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 14 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
              />
            </svg>
          </button>
        </div>
        <div className="popup-body p-24p overflow-y-auto relative max-h-[calc(100vh-300px)]">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
