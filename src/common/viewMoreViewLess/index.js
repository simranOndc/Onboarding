import React, { useMemo, useState } from "react";

const ViewMoreLess = ({ html, maxChar, className }) => {
  const [isExpanded, setIsExpanded] = useState(false); // Set the initial state of the toggle

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded); // Set the toggle value
  };

  // Get the text to display based on the toggle value
  const nonExpandText = useMemo(() => {
    if (html[maxChar - 1] === "<") {
      return html.slice(0, maxChar - 1);
    } else {
      return html.slice(0, maxChar);
    }
  }, [html]);
  return (
    <div>
      <div
        dangerouslySetInnerHTML={{
          __html: isExpanded ? html : nonExpandText,
        }}
      />
      {maxChar < html.length && (
        <button className={className} onClick={toggleExpanded}>
          {isExpanded ? "View Less" : "View More"}
        </button>
      )}
    </div>
  );
};

export default ViewMoreLess;
