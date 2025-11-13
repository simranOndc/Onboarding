import React from "react";

const ArrowRightAlt = (props) => {
  return (
    <svg 
      width={props?.width || 24} 
      height={props?.height || 24}  
      viewBox="0 0 24 24" 
      fill="none"  
    >
        <g clipPath="url(#clip0_386_6015)">
            <path d="M16.01 11.0001H5C4.45 11.0001 4 11.4501 4 12.0001C4 12.5501 4.45 13.0001 5 13.0001H16.01V14.7901C16.01 15.2401 16.55 15.4601 16.86 15.1401L19.64 12.3501C19.83 12.1501 19.83 11.8401 19.64 11.6401L16.86 8.85008C16.55 8.53008 16.01 8.76008 16.01 9.20008V11.0001Z" fill={props.color || '#838383'}/>
        </g>
        <defs>
            <clipPath id="clip0_386_6015">
                <rect width="24" height="24" fill={props?.color || '#fff'}/>
            </clipPath>
        </defs> 
    </svg>
  );
};

export default ArrowRightAlt;