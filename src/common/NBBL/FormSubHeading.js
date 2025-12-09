import { tailwindClass } from "../../dashboard/User/Profile/tailwindClasses";
import PlusIcon from "../icons/PlusIcon";

const FormSubHeading = ({
  className,
  admin,
  isEdit,
  dataLength,
  count,
  title,
  addMore = () => {},
  showAddMore,
  initialData,
  setFunction,
}) => {
  const { form_heading } = tailwindClass;
  return (
    <div className={form_heading}>
      <div className={className}>
        <span className={`pr-[8px]`}>{count}</span>
        {title}
      </div>
      {isEdit && dataLength < 5 ? (
        <div
          onClick={() => addMore(setFunction, initialData)}
          className="cursor-pointer flex items-center gap-[4px] text-xs font-bold text-colorDarkBlue"
        >
          {" "}
          <PlusIcon /> Add Another
        </div>
      ) : (
        <div
          className={`${showAddMore === false && "hidden"} ${
            admin === true && "hidden"
          } flex items-center gap-[4px] text-xs font-bold text-colorDarkBlue opacity-50`}
        >
          {" "}
          <PlusIcon /> Add Another
        </div>
      )}
    </div>
  );
};
export default FormSubHeading;
