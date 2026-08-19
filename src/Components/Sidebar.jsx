import { useState } from "react";

const Sidebar = () => {
  // 1. Initialize the active link state (defaults to "Home")
  const [activeLink, setActiveLink] = useState("Home");

  const navItems = [
    { title: "Menu", links: ["Home", "Discover", "Album", "Artists"] },
    { title: "Library", links: ["Recently Added", "Most Played"] },
    {
      title: "Playlist & Favorites",
      links: ["Your Favorites", "Your Playlist", "Added to Playlist"],
    },
  ];

  return (
    <aside className="sticky top-0  w-nav flex flex-col px-2xl py-xl">
      <nav className="flex flex-col h-full gap-xl w-full ">
        <h1 className="bg-linear-to-r from-accent from-0% to-accent-secondary to-120% bg-clip-text text-transparent text-heading font-semibold">
          Melodies
        </h1>

        {/* Mapped Navigation Sections */}
        {navItems.map((item) => (
          <div key={item.title} className="flex flex-col gap-md">
            <h2 className="uppercase opacity-70 text-accent text-label">
              {item.title}
            </h2>
            <ul className="flex flex-col ">
              {item.links.map((link) => {
                const isActive = activeLink === link;

                return (
                  <li
                    key={link}
                    onClick={() => setActiveLink(link)}
                    className={`
                    pt-xs cursor-pointer transition-all duration-200 
                    ${
                      isActive
                        ? "text-ink bg-accent px-sm rounded-sm"
                        : "text-muted hover:text-ink"
                    }
                  `}
                  >
                    {link}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <div className="flex flex-col gap-md ">
          <h2 className="uppercase opacity-70 text-accent text-label">
            General
          </h2>
          <ul className="flex flex-col ">
            <li
              onClick={() => setActiveLink("Settings")}
              className={`
              relative cursor-pointer pt-xs transition-all duration-200
              ${
                activeLink === "Settings"
                  ? "text-ink bg-accent px-sm rounded-sm"
                  : "text-muted hover:text-ink"
              }
            `}
            >
              Settings
            </li>

            <li>
              <button className="pt-xs text-accent hover:text-accent/80 cursor-pointer text-left transition duration-200">
                Logout
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
