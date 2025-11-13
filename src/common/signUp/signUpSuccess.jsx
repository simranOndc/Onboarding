import React, { useContext } from 'react';
import { PermissionContext } from '../../context/roleAccessPermissions/accessContext';
import ArrowRightAlt from '../icons/ArrowRightAlt';

const SignUpSuccess = () => {
  const accessMeData = useContext(PermissionContext)?.meData?.user; // Access user data from context

  return (
    <div className='flex justify-center align-middle h-screen flex-col text-center'>
        <p>You have registered on ONDC successfully</p>
        <div className='text-xl text-colorDarkBlue font-bold mt-12p mb-0'>Hey {accessMeData?.full_name}, You are all set to go ahead !</div>
        <div className='mt-5'>Continue <ArrowRightAlt /></div>
    </div>
  )
}

export default SignUpSuccess