import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import messages from "../../constant/form.validation.messages";

const validation = Yup.object().shape({
  title: Yup.string().trim().required(messages.requiredError),
  category_tag: Yup.string().required(messages.requiredError),
  sub_category_tag: Yup.string().required(messages.requiredError),
  type: Yup.string().required(messages.requiredError),
  url: Yup.string().when("type", {
    is: (type) => {
      return type == 1;
    },
    then: (schema) => schema.required(messages.requiredError),
  }),
  file: Yup.string().when("type", {
    is: (type) => {
      return type == 0;
    },
    then: (schema) => schema.required(messages.requiredError),
  }),
});

export default { resolver: yupResolver(validation) };
