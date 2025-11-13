import styled from "styled-components";

export const CheckBox = styled.div`
    position: relative;
    input {
        opacity: 0;
        cursor: pointer;
        width: 20px;
        height: 16px;
    }
    label {
        cursor: pointer;
    }
    & svg {
        position: absolute;
        left: -3px;
        top: -3px;
        z-index: -1;
    } 
`;