import React, { useState } from 'react'

const Login = ({handleLogin}) => {

  const [email, SetEmail] = useState('')
  const [password, SetPassword] = useState('')

  const SUbmitHandler = (e) => {
    e.preventDefault()
     handleLogin(email, password)
    SetEmail("")
    SetPassword("")
}
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 rounded-xl border-emerald-600 p-20'>
        <h2 className='mb-15 text-5xl font-bold flex justify-center text-emerald-600'>Login</h2>
        <form
         onSubmit={(e) => {
          e.preventDefault()
          SUbmitHandler(e)
        }} 
        className='flex flex-col items-center justify-center'>
          <input 
          required 
          value={email}
          onChange={(e)=> {
            SetEmail(e.target.value)
          }}
          className=' text-white outline-none bg-transparent border-2 border-emerald-600 text-xl px-5 py-4 rounded-full placeholder:text-gray-500'  type="email" placeholder='Enter your Email' />
          <input
           required
           value={password}
           onChange={(e) => {
            SetPassword(e.target.value)
           }}
            className=' text-white outline-none bg-transparent border-2 border-emerald-600 text-xl px-5 py-4 rounded-full mt-5 placeholder:text-gray-500' type="password" placeholder='Enter Your Password' />
          <button className=' text-white mt-5 outline-none border-none bg-emerald-600 text-xl px-5 py-4 rounded-full placeholder:text-white'>Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login
