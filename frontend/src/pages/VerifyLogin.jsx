// import React, { useContext, useEffect, useState } from 'react';
// import { ShopContext } from '../context/ShopContext';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import { useLocation, useNavigate } from 'react-router-dom';

// const VerifyLogin = () => {
//   const { token, setToken, backendUrl } = useContext(ShopContext);
//   const [otp, setOtp] = useState('');
//   const [email, setEmail] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [countdown, setCountdown] = useState(0);
  
//   const location = useLocation();
//   const navigate = useNavigate();

//   // Get email from URL params or state
//   useEffect(() => {
//     const params = new URLSearchParams(location.search);
//     const emailParam = params.get('email');
    
//     if (emailParam) {
//       setEmail(emailParam);
//     } else if (location.state?.email) {
//       setEmail(location.state.email);
//     } else {
//       // Redirect if no email found
//       navigate('/login');
//     }
//   }, [location, navigate]);

//   // Handle countdown for resend OTP
//   useEffect(() => {
//     if (countdown > 0) {
//       const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
//       return () => clearTimeout(timer);
//     }
//   }, [countdown]);

//   // Redirect if already logged in
//   useEffect(() => {
//     if (token) {
//       navigate('/');
//     }
//   }, [token, navigate]);

//   const handleVerify = async (e) => {
//     e.preventDefault();
//     if (!otp) {
//       toast.error('Please enter the OTP');
//       return;
//     }

//     setIsLoading(true);
//     try {
//       const response = await axios.post(`${backendUrl}/api/user/verify-otp`, { email, otp });
      
//       if (response.data.success) {
//         toast.success(response.data.message);
//         setToken(response.data.token);
//         localStorage.setItem('token', response.data.token);
//         navigate('/');
//       } else {
//         toast.error(response.data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleResendOTP = async () => {
//     if (countdown > 0) return;
    
//     setIsLoading(true);
//     try {
//       const response = await axios.post(`${backendUrl}/api/user/resend-otp`, { email });
      
//       if (response.data.success) {
//         toast.success(response.data.message);
//         setCountdown(60); // 60 seconds cooldown
//       } else {
//         toast.error(response.data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={handleVerify} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
//       <div className="inline-flex items-center gap-2 mb-2 mt-10">
//         <p className='prata-regular text-3xl'>Verify Email</p>
//         <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
//       </div>
      
//       <div className="w-full text-center mb-4">
//         <p>Please enter the verification code sent to</p>
//         <p className="font-medium">{email}</p>
//       </div>
      
//       <input 
//         onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
//         value={otp} 
//         type="text"
//         pattern="[0-9]*"
//         inputMode="numeric"
//         maxLength="6"
//         className='w-full px-3 py-2 border border-gray-800 text-center text-2xl tracking-widest' 
//         placeholder='Enter OTP' 
//       />
      
//       <div className="w-full flex justify-between items-center text-sm mt-1">
//         <p className='cursor-pointer' onClick={handleResendOTP}>
//           {countdown > 0 ? `Resend OTP in ${countdown}s` : 'Resend OTP'}
//         </p>
//         <p onClick={() => navigate('/login')} className='cursor-pointer'>
//           Back to Login
//         </p>
//       </div>
      
//       <button 
//         className='bg-black text-white font-light px-8 py-2 mt-4 w-full'
//         disabled={isLoading}
//       >
//         {isLoading ? 'Verifying...' : 'Verify'}
//       </button>
//     </form>
//   );
// };

// export default VerifyLogin;

import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useSearchParams } from 'react-router-dom';

const VerifyLogin = () => {
  const { token, setToken, navigate, backendUrl } = useContext(ShopContext);
  const [otp, setOtp] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  
  const [searchParams] = useSearchParams();

  // Get email from URL params
  useEffect(() => {
    const emailParam = searchParams.get('email');
    
    if (emailParam) {
      setEmail(decodeURIComponent(emailParam));
    } else {
      // Redirect if no email found
      toast.error('No email provided for verification');
      navigate('/login');
    }
  }, [searchParams, navigate]);

  // Handle countdown for resend OTP
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // Redirect if already logged in
  useEffect(() => {
    if (token) {
      navigate('/');
    }
  }, [token, navigate]);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!otp) {
      toast.error('Please enter the OTP');
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post(`${backendUrl}/api/user/verify-otp`, { email, otp });
      
      if (response.data.success) {
        toast.success(response.data.message || 'Email verified successfully');
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
        navigate('/');
      } else {
        toast.error(response.data.message || 'Verification failed');
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (countdown > 0) return;
    
    setIsLoading(true);
    try {
      const response = await axios.post(`${backendUrl}/api/user/resend-otp`, { email });
      
      if (response.data.success) {
        toast.success(response.data.message || 'OTP sent successfully');
        setCountdown(60); // 60 seconds cooldown
      } else {
        toast.error(response.data.message || 'Failed to resend OTP');
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleVerify} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className='prata-regular text-3xl'>Verify Email</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
      </div>
      
      <div className="w-full text-center mb-4">
        <p>Please enter the verification code sent to</p>
        <p className="font-medium">{email}</p>
      </div>
      
      <input 
        onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
        value={otp} 
        type="text"
        pattern="[0-9]*"
        inputMode="numeric"
        maxLength="6"
        className='w-full px-3 py-2 border border-gray-800 text-center text-2xl tracking-widest' 
        placeholder='Enter OTP' 
      />
      
      <div className="w-full flex justify-between items-center text-sm mt-1">
        <button 
          type="button" 
          className='text-sm cursor-pointer text-blue-600 hover:text-blue-800'
          onClick={handleResendOTP}
          disabled={countdown > 0}
        >
          {countdown > 0 ? `Resend OTP in ${countdown}s` : 'Resend OTP'}
        </button>
        <button 
          type="button" 
          onClick={() => navigate('/login')} 
          className='text-sm cursor-pointer'
        >
          Back to Login
        </button>
      </div>
      
      <button 
        className='bg-black text-white font-light px-8 py-2 mt-4 w-full'
        disabled={isLoading}
        type="submit"
      >
        {isLoading ? 'Verifying...' : 'Verify'}
      </button>
    </form>
  );
};

export default VerifyLogin;