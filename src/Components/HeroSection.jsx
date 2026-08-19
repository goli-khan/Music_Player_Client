import hero from "/hero.svg";

const HeroSection = () => {
  return (
    <div
      className="rounded-lg relative w-full h-screen bg-cover bg-center bg-no-repeat flex flex-col justify-between"
      style={{ backgroundImage: `url(${hero})` }}
    >
      {/* --- NAVBAR SECTION --- */}
      <nav className="w-full flex items-center justify-between px-4xl py-xl z-10">
        <div className="">
          <input
            type="text"
            placeholder="Search..."
            className="px-lg py-sm rounded-full bg-ink/20 text-ink placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
          />
        </div>

        <div className="hidden md:flex flex-1 justify-around space-x-sm text-white font-semibold">
          <a href="#" className="hover:text-muted">
            Home
          </a>
          <a href="#" className="hover:text-muted">
            Features
          </a>
          <a href="#" className="hover:text-muted">
            About
          </a>
        </div>

        <div className="flex items-center space-x-sm">
          <button className="bg-none border border-accent text-accent px-touch py-md rounded-sm font-semibold hover:cursor-pointer">
            Login
          </button>
          <button className="bg-accent text-ink px-touch py-md rounded-sm font-semibold hover:bg-opacity-90">
            Sign Up
          </button>
        </div>
      </nav>

      {/* --- HERO CONTENT SECTION (Left Aligned) --- */}
      <div className="flex grow items-center z-10 px-4xl">
        <div className="w-1/2">
          <h1 className="text-heading font-bold mb-2xl">
            All the <span className="text-accent">Best Songs</span> in One Place
          </h1>
          <p className="text-subbody mb-lg text-justify">
            On this website you can access an amazing collection of popular and
            new songs in one place. Stream you favorite tracks in high quality
            and enjoy without interruptions. Whatever your taste in music we
            have it all here <span className="text-accent">For You.</span>
          </p>
          <div className="flex gap-4xl text-body">
            <button className="bg-accent text-ink px-touch py-md rounded-sm font-semibold hover:cursor-pointer">
              Discover Now
            </button>
            <button className="border border-accent-secondary text-accent-secondary px-touch py-md rounded-sm font-semibold hover:cursor-pointer">
              Create Playlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
