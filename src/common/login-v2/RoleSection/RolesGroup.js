import { useNavigate } from "react-router-dom";
import RadioboxInput from "../../FormsFields/RadioboxInput/RadioboxInput";
import { Group } from "../styled";

const RolesGroup = ({ metaData, selectedRoleId, setSelectedRoleId }) => {
  const navigate = useNavigate();
  // Check if any role in this group is selected
  const isGroupActive = metaData?.roles?.some(
    (role) => role?.role_id === selectedRoleId
  );

  return (
    <Group className={isGroupActive ? "active" : ""}>
      {metaData?.name && (
        <p className="text-[#111827] mb-[16px] font-semibold">
          {metaData?.name}
        </p>
      )}
      {metaData?.roles?.length > 0 &&
        metaData?.roles.map((role, i) => {
          return (
            <div key={i}>
              <div className={`flex justify-between flex-wrap mb-[4px]`}>
                <RadioboxInput
                  name="domain"
                  // value={roles?.domain?.value}
                  label={role?.role_name}
                  id={role?.role_id}
                  checked={role?.role_id === selectedRoleId}
                  onChange={() => {
                    setSelectedRoleId(role?.role_id);
                    if (role?.is_merchant) {
                      navigate("/merchant-registration");
                    }
                  }}
                  labelClassName="text-[#111827] text-[14px] !font-semibold"
                />
              </div>
              <div
                className="text-[14px] pl-[28px] flex-[0_0_100%] mb-[12px]"
                dangerouslySetInnerHTML={{
                  __html: role?.learn_more_content || "",
                }}
              />
            </div>
          );
        })}
    </Group>
  );
};

export default RolesGroup;
