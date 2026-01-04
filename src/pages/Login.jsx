const Login = () => {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="bg-black p-10 rounded w-96">
          <h1 className="text-2xl font-bold mb-6">Sign In</h1>
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 mb-4 bg-gray-800 rounded"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 mb-4 bg-gray-800 rounded"
          />
          <button className="w-full bg-netflixRed py-3 rounded font-semibold">
            Sign In
          </button>
        </div>
      </div>
    );
  };
  
  export default Login;
  