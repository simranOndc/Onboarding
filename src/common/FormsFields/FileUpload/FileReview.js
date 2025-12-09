import { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import mammoth from "mammoth/mammoth.browser";
import { pdfjs } from "react-pdf";
import { docExtensions, imageExtensions } from "../../../utils/common";

// Configure the worker for react-pdf
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const FilePreview = ({ file }) => {
  const [previewContent, setPreviewContent] = useState(null);

  const getFileExtension = (name) => name.split(".").pop().toLowerCase();

  const isRemoteUrl = (fileUrl) =>
    typeof fileUrl?.url === "string" &&
    (fileUrl?.url.startsWith("http://") || fileUrl?.url.startsWith("https://"));

  const iFrameComponent = (url, title) => {
    return (
      <iframe
        src={url}
        width="100%"
        height="600px"
        title={title || "file-preview"}
      />
    );
  };

  // ---------------- LOCAL FILE HANDLER ----------------
  const handleLocalFile = (file) => {
    const ext = getFileExtension(file.name);
    const reader = new FileReader();

    if (ext === "pdf") {
      setPreviewContent(
        iFrameComponent(URL.createObjectURL(file), "pdf-preview")
      );
    } else if (imageExtensions.includes(ext)) {
      setPreviewContent(
        <img
          src={URL.createObjectURL(file)}
          alt="preview"
          className="max-w-full"
        />
      );
    } else if (ext === "docx") {
      reader.onload = async (event) => {
        const arrayBuffer = event.target.result;
        try {
          const { value: html } = await mammoth.convertToHtml({ arrayBuffer });
          setPreviewContent(
            <div
              className="border border-gray-300 p-4 bg-gray-50 max-h-[600px] overflow-y-auto"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        } catch (err) {
          setPreviewContent(defaultPreview());
        }
      };
      reader.readAsArrayBuffer(file);
    } else if (["xlsx", "xls", "csv"].includes(ext)) {
      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
        const table = (
          <table className="border border-collapse w-full">
            <tbody>
              {rows?.map((row, i) => (
                <tr key={i}>
                  {row?.map((cell, j) => (
                    <td key={j} className="border px-2 py-1">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        );
        setPreviewContent(table);
      };
      reader.readAsArrayBuffer(file);
    } else if (ext === "json") {
      reader.onload = (e) => {
        const obj = JSON.parse(e.target.result);
        setPreviewContent(<pre>{JSON.stringify(obj, null, 2)}</pre>);
      };
      reader.readAsText(file);
    } else {
      setPreviewContent(defaultPreview());
    }
  };

  // ---------------- REMOTE FILE HANDLER ----------------
  const handleRemoteFile = (fileUrl) => {
    let url = fileUrl?.url || fileUrl;
    const ext = getFileExtension(url);

    if (docExtensions.includes(ext)) {
      const docUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
        url
      )}`;
      setPreviewContent(iFrameComponent(docUrl, "doc-preview"));
    } else if (imageExtensions.includes(ext)) {
      setPreviewContent(
        <img src={url} alt="preview" style={{ maxWidth: "100%" }} />
      );
    } else if (ext === "pdf" || ext === "json") {
      const encodedUrl = encodeURIComponent(url);
      const docUrl = `https://docs.google.com/viewer?url=${encodedUrl}&embedded=true`;
      setPreviewContent(iFrameComponent(docUrl, "doc-preview"));
    } else {
      setPreviewContent(defaultPreview());
    }
  };

  const defaultPreview = () => {
    return (
      <div className="flex justify-center mb-1 items-center flex-col">
        No preview available. Download the file to view.
      </div>
    );
  };

  // ---------------- MAIN USEEFFECT ----------------
  useEffect(() => {
    if (file instanceof Blob) {
      handleLocalFile(file);
    } else if (isRemoteUrl(file)) {
      handleRemoteFile(file);
    } else {
      setPreviewContent(null);
    }
  }, [file]);

  return <div>{previewContent || "Loading..."}</div>;
};

export default FilePreview;
