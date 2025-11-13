import React from 'react'; 
import CloseIcon from '../../../common/icons/CloseIcon';

const BookDemoSlotPopup = ({handleBookSlot}) => {
  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-x-hidden overflow-y-auto outline-0 z-[13] bg-black/60"
    onClick={handleBookSlot}
    >
      <div className="max-w-[90%] my-1 mx-auto flex items-center h-[calc(100%-32px)] min-h-[calc(100%-32px)] w-full md:max-w-[514px] lg:max-w-[980px]"
      onClick={(event)=>event.stopPropagation()}
      >
        <div className="rounded-[20px] shadow-lightGrey bg-colorWhite relative max-h-full flex flex-col w-full outline-0">
          <div className="flex justify-between pt-24p pb-12p border-b border-solid border-colorGrey/[0.12] mx-24p">
            <div className="font-bold text-xl text-colorLightBlack">
              Book Demo Slot
            </div>
            <div className="cursor-pointer shrink-0" onClick={handleBookSlot}>
              <CloseIcon /> 
            </div>
          </div> 
          <div className="px-24p pt-24p pb-24p relative overflow-x-hidden overflow-y-auto flex-auto">
            <div className='text-colorDarkGrey text-sm font-normal'>{`Please raise the demo request through messages with the below template :`}</div> <br></br>
            <div className='text-colorDarkGrey text-sm font-normal'>{`To: admin@ondc.com`}</div> <br></br>
            <div className='text-colorDarkGrey text-sm font-normal'>{`Subject: Demo Slot Request`}</div> <br></br>
            <div className='text-colorDarkGrey text-sm font-normal'>{`Dear Team,`}</div> <br></br>
            <div className='text-colorDarkGrey text-sm font-normal'>{`I am requesting a "Demo Slot" for the following integration:`}</div> <br></br>
            <div className='text-colorDarkGrey text-sm font-normal'>
              {`Requirement Title: <Title>`} <br></br> 
              {`Role <Role>`} <br></br> 
              {`Domain: <Domain>`} <br></br> 
              {`Transaction Type: <TransactionType>`} <br></br> 
              {`API Version: <Version>`} <br></br> <br></br> 
              {`Details for the Demo Slot are as follows:`} <br></br> <br></br> 
            </div>
            <div className='text-colorDarkGrey text-sm font-normal'>{`Date:`}</div>
            <div className='text-colorDarkGrey text-sm font-normal'>{`Start Time:`}</div>
            <div className='text-colorDarkGrey text-sm font-normal'>{`End Time:`}</div> <br></br> 
            <div className='text-colorDarkGrey text-sm font-normal'>{`Kindly accept the request.`}</div> <br></br> 
            <div className='text-colorDarkGrey text-sm font-normal'>{`Thank you.`}</div>
          </div> 
        </div>
      </div>
    </div>
  )
}

export default BookDemoSlotPopup