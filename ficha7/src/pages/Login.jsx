import React from "react";

const Login = () => {
  return (
    <>
      <h1>Login</h1>
      <form>
        <input type="email" placeholder="Email" /><br />
        <input type="password" placeholder="Password" /><br />
        <button>Entrar</button>
      </form>
    </>
  );
};

export default Login;