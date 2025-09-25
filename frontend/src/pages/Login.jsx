// import React, { useContext, useEffect, useState } from 'react'
// import { ShopContext } from '../context/ShopContext';
// import axios from 'axios';
// import { toast } from 'react-toastify';

// const Login = () => {

//   const [currentState,setCurrentState]=useState('Login');
//   const {token,setToken,navigate,backendUrl}=useContext(ShopContext);

//   const [name,setName]=useState('');
//   const [password,setPassword]=useState('');
//   const [email,setEmail]=useState('');

//   const onSubmitHandler=async(event)=>{
//     event.preventDefault();
//     try {
//       if(currentState==='Sign Up'){
//         const response=await axios.post(backendUrl+'/api/user/register',{name,email,password})
//         console.log(response.data);

//         if(response.data.success){
//           setToken(response.data.token);
//           localStorage.setItem('token',response.data.token)
//         } else{
//           toast.error(response.data.message)
//         }
//       }
//       else{
//         const response=await axios.post(backendUrl+'/api/user/login',{email,password})
//         if(response.data.success){
//           setToken(response.data.token)
//           localStorage.setItem('token',response.data.token)

//         } else{
//           toast.error(response.data.message)

//         }
//       }
      
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message)
      
      
//     }


//   }

//   useEffect(()=>{
//     if(token){
//       navigate('/');
//     }

//   },[token])


//   return (
//     <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
//       <div className="inline-flex items-center gap-2 mb-2 mt-10">
//         <p className='prata-regular text-3xl'>{currentState}</p>
//         <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
//       </div>

//       {currentState==='Login'?'': <input onChange={(e)=>setName(e.target.value)} value={name} type="text" className='w-full px-3 py-2 border border-gray-800' placeholder='Name' />}
//       <input onChange={(e)=>setEmail(e.target.value)} value={email} type="email" className='w-full px-3 py-2 border border-gray-800' placeholder='Email' />
//       <input onChange={(e)=>setPassword(e.target.value)} value={password} type="password" className='w-full px-3 py-2 border border-gray-800' placeholder='Password' />

//       <div className="w-full flex justify-between text-sm mt-[-8px]">
//       <p className='cursor-pointer'>Forgot your Password?</p>
        
//         {
//           currentState==='Login'
//           ? <p onClick={()=>setCurrentState('Sign Up')} className='cursor-pointer'>Create Account</p>
//           : <p onClick={()=>setCurrentState('Login')} className='cursor-pointer'>Login Instead</p>
//         }
//       </div>
//       <button className='bg-black text-white font-light px-8 py-2 mt-4'>{currentState==='Login'?'Sign In':'Sign Up'}</button>
      
//     </form>
//   )
// }

// export default Login


// import React, { useContext, useEffect, useState } from 'react';
// import { ShopContext } from '../context/ShopContext';
// import axios from 'axios';
// import { toast } from 'react-toastify';

// const Login = () => {
//   const [currentState, setCurrentState] = useState('Login');
//   const { token, setToken, navigate, backendUrl } = useContext(ShopContext);
//   const [isLoading, setIsLoading] = useState(false);

//   const [name, setName] = useState('');
//   const [password, setPassword] = useState('');
//   const [email, setEmail] = useState('');

//   const onSubmitHandler = async (event) => {
//     event.preventDefault();
//     setIsLoading(true);
    
//     try {
//       if (currentState === 'Sign Up') {
//         if (!name || !email || !password) {
//           toast.error('Please fill in all fields');
//           setIsLoading(false);
//           return;
//         }
        
//         const response = await axios.post(`${backendUrl}/api/user/register`, { name, email, password });
        
//         if (response.data.success) {
//           toast.success('Registration successful! Please verify your email.');
//           if (response.data.requireVerification) {
//             navigate(`/verify?email=${encodeURIComponent(email)}`, { state: { email } });
//           } else if (response.data.token) {
//             setToken(response.data.token);
//             localStorage.setItem('token', response.data.token);
//           }
//         } else {
//           toast.error(response.data.message);
//         }
//       } else {
//         if (!email || !password) {
//           toast.error('Please fill in all fields');
//           setIsLoading(false);
//           return;
//         }
        
//         const response = await axios.post(`${backendUrl}/api/user/login`, { email, password });
        
//         if (response.data.success) {
//           toast.success('Login successful!');
//           setToken(response.data.token);
//           localStorage.setItem('token', response.data.token);
//         } else if (response.data.requireVerification) {
//           toast.info('Please verify your email to continue');
//           navigate(`/verify?email=${encodeURIComponent(email)}`, { state: { email } });
//         } else {
//           toast.error(response.data.message);
//         }
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) {
//       navigate('/');
//     }
//   }, [token, navigate]);

//   return (
//     <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
//       <div className="inline-flex items-center gap-2 mb-2 mt-10">
//         <p className='prata-regular text-3xl'>{currentState}</p>
//         <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
//       </div>

//       {currentState === 'Login' ? '' : 
//         <input 
//           onChange={(e) => setName(e.target.value)} 
//           value={name} 
//           type="text" 
//           className='w-full px-3 py-2 border border-gray-800' 
//           placeholder='Name' 
//         />
//       }
      
//       <input 
//         onChange={(e) => setEmail(e.target.value)} 
//         value={email} 
//         type="email" 
//         className='w-full px-3 py-2 border border-gray-800' 
//         placeholder='Email' 
//       />
      
//       <input 
//         onChange={(e) => setPassword(e.target.value)} 
//         value={password} 
//         type="password" 
//         className='w-full px-3 py-2 border border-gray-800' 
//         placeholder='Password' 
//       />

//       <div className="w-full flex justify-between text-sm mt-[-8px]">
//         <p className='cursor-pointer'>Forgot your Password?</p>
        
//         {currentState === 'Login' ? 
//           <p onClick={() => setCurrentState('Sign Up')} className='cursor-pointer'>Create Account</p> : 
//           <p onClick={() => setCurrentState('Login')} className='cursor-pointer'>Login Instead</p>
//         }
//       </div>
      
//       <button 
//         className='bg-black text-white font-light px-8 py-2 mt-4 w-full'
//         disabled={isLoading}
//       >
//         {isLoading ? 'Processing...' : (currentState === 'Login' ? 'Sign In' : 'Sign Up')}
//       </button>
//     </form>
//   );
// };

// export default Login;


// import React, { useContext, useEffect, useState } from 'react';
// import { ShopContext } from '../context/ShopContext';
// import axios from 'axios';
// import { toast } from 'react-toastify';

// const Login = () => {
//   const [currentState, setCurrentState] = useState('Login');
//   const { token, setToken, navigate, backendUrl } = useContext(ShopContext);
//   const [isLoading, setIsLoading] = useState(false);

//   const [name, setName] = useState('');
//   const [password, setPassword] = useState('');
//   const [email, setEmail] = useState('');

//   const onSubmitHandler = async (event) => {
//     event.preventDefault();
//     setIsLoading(true);
    
//     try {
//       if (currentState === 'Sign Up') {
//         if (!name || !email || !password) {
//           toast.error('Please fill in all fields');
//           setIsLoading(false);
//           return;
//         }
        
//         const response = await axios.post(`${backendUrl}/api/user/register`, { name, email, password });
        
//         if (response.data.success) {
//           toast.success('Registration successful! Please verify your email.');
//           if (response.data.requireVerification) {
//             navigate(`/verify-email?email=${encodeURIComponent(email)}`);
//           } else if (response.data.token) {
//             setToken(response.data.token);
//             localStorage.setItem('token', response.data.token);
//           }
//         } else {
//           toast.error(response.data.message);
//         }
//       } else {
//         if (!email || !password) {
//           toast.error('Please fill in all fields');
//           setIsLoading(false);
//           return;
//         }
        
//         const response = await axios.post(`${backendUrl}/api/user/login`, { email, password });
        
//         if (response.data.success) {
//           toast.success('Login successful!');
//           setToken(response.data.token);
//           localStorage.setItem('token', response.data.token);
//         } else if (response.data.requireVerification) {
//           toast.info('Please verify your email to continue');
//           navigate(`/verify-email?email=${encodeURIComponent(email)}`);
//         } else {
//           toast.error(response.data.message);
//         }
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (token) {
//       navigate('/');
//     }
//   }, [token, navigate]);

//   return (
//     <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
//       <div className="inline-flex items-center gap-2 mb-2 mt-10">
//         <p className='prata-regular text-3xl'>{currentState}</p>
//         <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
//       </div>

//       {currentState === 'Login' ? '' : 
//         <input 
//           onChange={(e) => setName(e.target.value)} 
//           value={name} 
//           type="text" 
//           className='w-full px-3 py-2 border border-gray-800' 
//           placeholder='Name' 
//         />
//       }
      
//       <input 
//         onChange={(e) => setEmail(e.target.value)} 
//         value={email} 
//         type="email" 
//         className='w-full px-3 py-2 border border-gray-800' 
//         placeholder='Email' 
//       />
      
//       <input 
//         onChange={(e) => setPassword(e.target.value)} 
//         value={password} 
//         type="password" 
//         className='w-full px-3 py-2 border border-gray-800' 
//         placeholder='Password' 
//       />

//       <div className="w-full flex justify-between text-sm mt-[-8px]">
//         <p className='cursor-pointer'>Forgot your Password?</p>
        
//         {currentState === 'Login' ? 
//           <p onClick={() => setCurrentState('Sign Up')} className='cursor-pointer'>Create Account</p> : 
//           <p onClick={() => setCurrentState('Login')} className='cursor-pointer'>Login Instead</p>
//         }
//       </div>
      
//       <button 
//         className='bg-black text-white font-light px-8 py-2 mt-4 w-full'
//         disabled={isLoading}
//       >
//         {isLoading ? 'Processing...' : (currentState === 'Login' ? 'Sign In' : 'Sign Up')}
//       </button>
//     </form>
//   );
// };

// export default Login;


import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {
  const [currentState, setCurrentState] = useState('Login');
  const { token, setToken, navigate, backendUrl } = useContext(ShopContext);
  const [isLoading, setIsLoading] = useState(false);

  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    
    try {
      if (currentState === 'Sign Up') {
        if (!name || !email || !password) {
          toast.error('Please fill in all fields');
          setIsLoading(false);
          return;
        }
        
        const response = await axios.post(`${backendUrl}/api/user/register`, { name, email, password });
        
        if (response.data.success) {
          toast.success('Registration successful! Please verify your email.');
          if (response.data.requireVerification) {
            navigate(`/verify-email?email=${encodeURIComponent(email)}`);
          } else if (response.data.token) {
            setToken(response.data.token);
            localStorage.setItem('token', response.data.token);
          }
        } else {
          toast.error(response.data.message);
        }
      } else {
        if (!email || !password) {
          toast.error('Please fill in all fields');
          setIsLoading(false);
          return;
        }
        
        const response = await axios.post(`${backendUrl}/api/user/login`, { email, password });
        
        if (response.data.success) {
          toast.success('Login successful!');
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
        } else if (response.data.requireVerification) {
          toast.info('Please verify your email to continue');
          navigate(`/verify-email?email=${encodeURIComponent(email)}`);
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    try {
      window.location.href = `${backendUrl}/api/user/auth/${provider}`;
    } catch (error) {
      console.log(error);
      toast.error('Authentication failed. Please try again.');
    }
  };

  useEffect(() => {
    if (token) {
      navigate('/');
    }
    
    // Check for auth callback from social providers
    const urlParams = new URLSearchParams(window.location.search);
    const authToken = urlParams.get('token');
    const authError = urlParams.get('error');
    
    if (authToken) {
      setToken(authToken);
      localStorage.setItem('token', authToken);
      toast.success('Login successful!');
      // Clear URL params and navigate
      window.history.replaceState({}, document.title, window.location.pathname);
      navigate('/');
    } else if (authError) {
      toast.error(decodeURIComponent(authError));
      // Clear URL params
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [token, navigate, setToken]);

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className='prata-regular text-3xl'>{currentState}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
      </div>

      {currentState === 'Login' ? '' : 
        <input 
          onChange={(e) => setName(e.target.value)} 
          value={name} 
          type="text" 
          className='w-full px-3 py-2 border border-gray-800' 
          placeholder='Name' 
        />
      }
      
      <input 
        onChange={(e) => setEmail(e.target.value)} 
        value={email} 
        type="email" 
        className='w-full px-3 py-2 border border-gray-800' 
        placeholder='Email' 
      />
      
      <input 
        onChange={(e) => setPassword(e.target.value)} 
        value={password} 
        type="password" 
        className='w-full px-3 py-2 border border-gray-800' 
        placeholder='Password' 
      />

      <div className="w-full flex justify-between text-sm mt-[-8px]">
        <p className='cursor-pointer'>Forgot your Password?</p>
        
        {currentState === 'Login' ? 
          <p onClick={() => setCurrentState('Sign Up')} className='cursor-pointer'>Create Account</p> : 
          <p onClick={() => setCurrentState('Login')} className='cursor-pointer'>Login Instead</p>
        }
      </div>
      
      <button 
        className='bg-black text-white font-light px-8 py-2 mt-4 w-full'
        disabled={isLoading}
      >
        {isLoading ? 'Processing...' : (currentState === 'Login' ? 'Sign In' : 'Sign Up')}
      </button>

      {/* Social Login Section */}
      <div className="w-full mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleSocialLogin('google')}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-medium text-gray-800 shadow-sm border border-gray-300 hover:bg-gray-50"
          >
            <svg className="h-5 w-5" aria-hidden="true" viewBox="0 0 24 24">
              <path
                d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L20.0303 3.125C17.9502 1.19 15.2353 0 12.0003 0C7.31028 0 3.25527 2.69 1.28027 6.60998L5.27028 9.70498C6.21525 6.86002 8.87028 4.75 12.0003 4.75Z"
                fill="#EA4335"
              />
              <path
                d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.34 17.25 16.08 18.1L19.945 21.1C22.2 19.01 23.49 15.92 23.49 12.275Z"
                fill="#4285F4"
              />
              <path
                d="M5.26498 14.2949C5.02498 13.5699 4.88501 12.7999 4.88501 11.9999C4.88501 11.1999 5.01998 10.4299 5.26498 9.7049L1.275 6.60986C0.46 8.22986 0 10.0599 0 11.9999C0 13.9399 0.46 15.7699 1.28 17.3899L5.26498 14.2949Z"
                fill="#FBBC05"
              />
              <path
                d="M12.0004 24.0001C15.2404 24.0001 17.9654 22.935 19.9454 21.095L16.0804 18.095C15.0054 18.82 13.6204 19.245 12.0004 19.245C8.8704 19.245 6.21537 17.135 5.2654 14.29L1.27539 17.385C3.25539 21.31 7.3104 24.0001 12.0004 24.0001Z"
                fill="#34A853"
              />
            </svg>
            Google
          </button>

          <button
            type="button"
            onClick={() => handleSocialLogin('github')}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-medium text-gray-800 shadow-sm border border-gray-300 hover:bg-gray-50"
          >
            <svg className="h-5 w-5" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z"
                clipRule="evenodd"
              />
            </svg>
            GitHub
          </button>
        </div>
      </div>
    </form>
  );
};

export default Login;