import React from 'react'

const Header = () => {
//  const [userName, setUserName] = useState('')

//  if(!data) {
//   setUserName('Admin')
//  }else{
//   setUserName(data.firstName)
//  }

const logOutUser = () => {
  localStorage.setItem('loggedInUser', '')
  window.location.reload()
}

  return (
    <div className='text-white flex justify-between items-end'>
      <h1 className='text-2xl font-medium' >Hello <br /> <span className='text-3xl font-semi-bold'>userName</span>😊</h1>
      <button onClick={logOutUser} className='bg-red-600 rounded-xl px-5 py-2 text-white'>Log Out</button>
    </div>
  )
}

export default Header
