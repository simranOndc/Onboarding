import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ButtonBox } from "./styled";

const SubmitBtn = (props) => {
  const {
    name,
    type,
    className,
    onClickFunc,
    to,
    children,
    link,
    submitOnEnter = false,
  } = props;

  // Submit on enter key press
  useEffect(() => {
    if (onClickFunc && submitOnEnter) {
      const keyDownHandler = (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          onClickFunc();
        }
      };
      document.addEventListener("keydown", keyDownHandler); // Add event listener to the document
      return () => {
        document.removeEventListener("keydown", keyDownHandler); // Remove event listener from the document
      };
    }
  }, [submitOnEnter]);

  return (
    <>
      {link ? (
        <Link to={to} className={className}>
          {children}
        </Link>
      ) : (
        <ButtonBox>
          <button
            type={type}
            className={className}
            onClick={onClickFunc ? () => onClickFunc() : () => {}}
          >
            {name}
          </button>
        </ButtonBox>
      )}
    </>
  );
};

export default SubmitBtn;
