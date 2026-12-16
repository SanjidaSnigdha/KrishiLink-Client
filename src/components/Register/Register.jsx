import { useState } from "react";
import { Navigate, useLocation } from "react-router";
import useAuth from "../../hooks/useAuth";

const Register = () => {
  const { user, createUser, signInUser, signInWithGoogle } = useAuth();
  const [isLogin, setIsLogin] = useState(false);
  const [error, setError] = useState("");
  const location = useLocation();

  // after signing in, go back to the page the user wanted
  if (user) {
    return <Navigate to={location.state || "/"} replace></Navigate>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    const { name, email, password } = e.target.elements;
    const action = isLogin
      ? signInUser(email.value, password.value)
      : createUser(name.value, email.value, password.value);
    action.catch((err) => setError(err.message));
  };

  const handleGoogleSignIn = () => {
    setError("");
    signInWithGoogle().catch((err) => setError(err.message));
  };

  return (
    <div className="card bg-base-100 mx-auto my-10 w-full max-w-sm shrink-0 shadow-2xl">
      <h1 className="text-4xl font-bold text-center mt-6">
        {isLogin ? "Login" : "Register now!"}
      </h1>

      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <fieldset className="fieldset">
            {!isLogin && (
              <>
                <label className="label">Name</label>
                <input name="name" className="input" placeholder="Name" required />
              </>
            )}
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Email"
              required
            />
            <label className="label">Password</label>
            <input
              name="password"
              type="password"
              className="input"
              placeholder="Password"
              minLength={6}
              required
            />
            <button className="btn btn-secondary mt-4">
              {isLogin ? "Login" : "Register"}
            </button>
          </fieldset>
        </form>
        {error && <p className="text-error">{error}</p>}
        <button
          type="button"
          className="link link-hover"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "New here? Register"
            : "Already have an account? Login"}
        </button>

        {/* Google */}
        <button
          onClick={handleGoogleSignIn}
          className="btn bg-white text-black border-[#e5e5e5]"
        >
          <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          Login with Google
        </button>
      </div>
    </div>
  );
};

export default Register;
