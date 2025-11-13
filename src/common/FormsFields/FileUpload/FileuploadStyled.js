import styled from "styled-components";

export const FileUploadInput = styled.div`
  &.remove-Lable .uploadLabel {
    display: none;
  }
  &.remove-Lable .ondc-fileupload-info{
    width:max-content;
  }
  &.upload-error {
    .ondc-fileupload-file {
      border-color: #e12e2e;
    }
    .ondc-fileupload-info {
      color: #e12e2e;
    }
  }
  .ondc-fileupload-number {
    margin-bottom: 0;
    min-height: 68px;
  }
  .ondc-required {
    color: #e12e2e;
    top: -0.3em;
  }
  &.complyPolicyUpload {
    min-width: 160px;
    .uploadLabel {
      display: none;
    }
    .ondc-fileupload-info {
      display: none;
    }
  }
  &.hide-label {
    .uploadLabel {
      display: none;
    }
  }
`;
