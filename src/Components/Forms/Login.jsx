const Login = () => {
  return (
    <div className="pt-md w-[78vh]">
      <div className="flex flex-col ">
        <label htmlFor="email" className="mt-xs">
          E-mail
        </label>
        <input
          type="email"
          className="border rounded-xs  my-sm py-xs px-sm text-subbody placeholder:text-label"
          id="email"
          placeholder="Enter your E-Mail"
        />
      </div>
      <div className="flex flex-col">
        <label htmlFor="password" className="">
          Password
        </label>
        <input
          className="border rounded-xs my-sm py-xs px-sm text-subbody placeholder:text-label"
          type="password"
          id="password"
          placeholder="Enter password"
        />
      </div>
      <button className="border border-accent rounded-xs w-full my-md py-xs bg-accent ">
        Login
      </button>

      <div class="flex items-center">
        <div class="h-px bg-gray-300 flex-1"></div>
        <span class="px-2 text-sm text-muted font-medium">or</span>
        <div class="h-px bg-gray-300 flex-1"></div>
      </div>

      <button className=" rounded-xs w-full my-md border-2 py-xs ">
        Sign in with Google
      </button>
    </div>
  );
};

export default Login;
