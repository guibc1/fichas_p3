import React from "react";

const Signup = () => {
  return (
    <>
      <h1>Sign Up</h1>
      <form>
        <input type="text" placeholder="Nome" /><br />
        <input type="email" placeholder="Email" /><br />
        <input type="password" placeholder="Password" /><br />
        <button>Registar</button>
      </form>
    </>
  );
};

export default Signup;