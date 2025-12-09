import RadioInactive, { RadioActive } from "../../icons/RadioBox";
import { RadioBox } from "./RadioBoxStyle";

const RadioboxInput = (props) => {
  const {
    id, // optional - id should be unique
    name, // name of input field
    value, //optional
    label, // label to show on screen
    checked, // true | false
    onChange,
    disabled = false,
    className, // optional extra classname
    isHTML = false,
    labelClassName,
  } = props;
  return (
    <RadioBox className={className}>
      <input
        type="radio"
        id={id || name || ""}
        name={name}
        value={value || ""}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
      />
      {label && (
        <label className={labelClassName} htmlFor={id}>
          <RadioInactive />
          <RadioActive />
          {isHTML ? (
            <p
              dangerouslySetInnerHTML={{
                __html: label,
              }}
            />
          ) : (
            label
          )}
        </label>
      )}
    </RadioBox>
  );
};

export default RadioboxInput;
