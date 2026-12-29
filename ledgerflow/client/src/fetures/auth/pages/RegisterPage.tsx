import React from 'react'
import RegisterForm from '../components/RegisterForm'

const RegisterPage = () => {

    const handleRegister = async (values: any) => {
    console.log(values);
    // Later: call useRegister() TanStack Query mutation
  };

  
  return (
    <RegisterForm
      onSubmit={handleRegister}
      onLoginClick={() => window.location.href = "/login"}
    />
  )
}

export default RegisterPage
