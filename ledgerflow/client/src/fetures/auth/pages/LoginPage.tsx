import LoginForm from "../../../components/auth/LoginForm";

const LoginPage = () => {
  const handleLogin = async (values: any) => {
    console.log(values);
    // Later: call useLogin() TanStack Query mutation
  };

  return (
    <LoginForm
      onSubmit={handleLogin}
      onRegisterClick={() => window.location.href = "/register"}
      onForgotPassword={() => console.log("Forgot password")}
    />
  );
};

export default LoginPage;