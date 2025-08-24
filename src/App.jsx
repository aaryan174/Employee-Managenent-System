import React, { use, useContext, useEffect, useState } from 'react'
import Login from './components/Auth/login'
import EmployeeDashboard from './components/dashboard/EmployeeDashboard'
import AdminDashboard from './components/dashboard/AdminDashboard'
import { setLocalStorage } from './utils/localStorage'
import { AuthContext } from './context/AuthProvider'





const App = () => {

const [user, setUser] = useState(null)
const [loggedInUserData, setLoggedInUserData] = useState(null)
const [userData, setUserData] = useContext(AuthContext)


useEffect(() => {
  const loggedInUser = localStorage.getItem('loggedInUser')
  if(loggedInUser){
    const userData = JSON.parse(loggedInUser)
    console.log(userData); 
    setUser(userData.role)
    setLoggedInUserData(userData.data)
  }
},[])

useEffect(() => {
  setLocalStorage()
}, [])

useEffect(() => {
  if(userData){
  const loggedInUser = localStorage.getItem("loggedInUser")
  if(loggedInUser) {
    setUser(loggedInUser.role)
   }
  }
}, [userData])


const handleLogin = (email, password) => {
  if (email == 'admin@ems.com' && password == '123') {
    setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({role: 'Admin'}))

  }else if (userData) {
    const employee = userData.find((e) => email == e.email && e.password == password)

    if(employee) {
        setUser('employees')
        setLoggedInUserData(employee)
       localStorage.setItem('loggedInUser', JSON.stringify({role: 'employee', data: employee}))
    } else {
      alert("invalid credentials")
    }
   
  }  else {
    alert('invalid credentials')
  }
}

  return (
    <>
    {!user ? <Login handleLogin={handleLogin} />: ''}

    {user == 'admin' ? <AdminDashboard /> : (user == 'employees' ? <EmployeeDashboard data={loggedInUserData}/> : null)}
    {/* <EmployeeDashboard /> */}
    {/* <AdminDashboard /> */}
    </>
  )
}

export default App
