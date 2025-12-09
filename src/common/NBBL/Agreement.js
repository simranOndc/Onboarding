import { tailwindClass } from "../../dashboard/User/Profile/tailwindClasses";
// import AttachmentIcon from "../icons/AttachmentIcon";
import DownloadIcons from "../icons/DownloadIcons";
// import Test from "../../../public/pdf/test";

const Agreement = () => {
  const { form_heading, form_wrp } =
    tailwindClass;
  return (
    <section>
      <div className={form_heading}>
        <div className="flex tiem-center gap-x-[24px]">
          <div>
            <span className="pr-[8px]">9.</span>NBBL Agreement
          </div>
          <div className="flex tiem-center gap-x-[6px]">
            <a href='/pdf/NP-SA-Terms-execution-version-10.04.24-1.pdf' download className="cursor-pointer flex items-center gap-[4px] text-xs font-bold text-colorDarkBlue">
              <DownloadIcons />Download
            </a>
          </div>
        </div>
      </div>
      <div className={form_wrp}>
        <div className='mb-[24px] text-xs w-full'>
          This agreement is for reference only. You may reach out to NBBL team for queries on agreement and sharing signed agreement copy
        </div>
        {/* <div className="mb-[24px] w-full text-xs">last Updated On: 20/01/2025, 14:30</div> */}

      </div>
    </section>
  )
}

export default Agreement;