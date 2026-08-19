const Signup = () => {
  return (
    <div className="pt-md">
      <div className="flex gap-2xl">
        <div className="">
          <label htmlFor="name" className="">
            Name
          </label>
          <input
            className="border rounded-xs my-sm py-xs px-sm text-subbody placeholder:text-label"
            type="text"
            id="name"
            placeholder="Enter your name"
          />
        </div>
        <div>
          <label htmlFor="number">Number</label>
          <input
            className="border rounded-xs my-sm py-xs px-sm text-subbody placeholder:text-label [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            type="number"
            id="number"
            placeholder="Enter your number"
          />
        </div>
      </div>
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
      <button className="border border-accent rounded-xs w-full my-md py-xs bg-accent ">
        Signup
      </button>

      <div className="flex items-center">
        <div className="h-px bg-gray-300 flex-1"></div>
        <span className="px-2 text-sm text-muted font-medium">or</span>
        <div className="h-px bg-gray-300 flex-1"></div>
      </div>

      <button className=" rounded-xs w-full my-md border-2 py-xs ">
        Sign up with Google
      </button>
    </div>
  );
};

export default Signup;
