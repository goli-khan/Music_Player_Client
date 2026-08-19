import HeroSection from "./HeroSection";
import Login from "./Forms/Login.jsx";
import Signup from "./Forms/Signup.jsx";
import { useState, useMemo } from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaPhoneAlt } from "react-icons/fa";
import { ConfigSectionRenderer } from "./Albums/MiddleSection.jsx";
import playlistData from "../data/DataSet.json";
import { getDashboardConfig } from "./Albums/TracksConfig.js";

const MainContent = () => {
  const [activeForm, setActiveForm] = useState("signup");
  const [selected, setSelected] = useState("signup");
  const allTracks = useMemo(
    () => Object.values(playlistData).flatMap((p) => p.tracks),
    [],
  );
  const sectionsConfig = useMemo(
    () => getDashboardConfig(allTracks),
    [allTracks],
  );

  const handleSingup = () => {
    setActiveForm("signup");
    setSelected("signup");
  };

  const handleLogin = () => {
    setActiveForm("login");
    setSelected("login");
  };

  return (
    <div className="">
      <HeroSection />
      <div style={{ background: "#0e0b12", padding: "30px", color: "#fff" }}>
        {/* Maps all 6 unique sections automatically from configuration */}
        {sectionsConfig.map((section) => (
          <ConfigSectionRenderer key={section.id} section={section} />
        ))}
      </div>
      <section className="flex flex-row gap-lg px-4xl py-xl">
        <div className="flex flex-col gap-md justify-center w-1/2">
          <h2 className="text-heading font-semibold ">Join our Platform</h2>
          <p className="text-body text-left">
            You can be <span className="text-accent">member </span>of our
            platform just by adding some necessary information. If you already
            have and account on our website, you can just hit the{" "}
            <span className="text-accent-secondary">Login button.</span>
          </p>
        </div>
        <div className=" bg-accent/29 rounded-md m-lg flex flex-col items-center px-xl py-2xl">
          <div className="flex gap-lg ">
            <button
              className={`text-body font-semibold transition-all ${selected === "signup" ? "underline text-accent underline-offset-4 text-subhead" : "decoration-transparent"}`}
              onClick={handleSingup}
            >
              Sign Up
            </button>
            <button
              className={`text-body font-semibold transition-all ${selected === "login" ? "underline text-accent underline-offset-4 text-subhead" : "decoration-transparent"}`}
              onClick={handleLogin}
            >
              Login
            </button>
          </div>

          {activeForm === "login" ? <Login /> : <Signup />}
        </div>
      </section>
      <footer className="flex gap-2xl mx-lg my-4xl">
        <div className="flex flex-col gap-md justify-center w-1/3">
          <h2 className="text-heading font-semibold">About</h2>
          <p className="text-subbody text-left">
            Melodies is a website that is has been created for over{" "}
            <span className="text-accent">5 years</span> now and is one of the
            omst famous music player website in the world. In this website you
            can listen and download songs for free. Also if you want no
            limitations in your music you can buy a{" "}
            <span className="text-accent-secondary">premium plan</span>.
          </p>
        </div>
        <div className="grow">
          <h2 className="border-b pb-sm text-subhead text-center">Melodies</h2>
          <ul className="text-body flex flex-col gap-xl pt-xl items-center ">
            <li className="hover:cursor-pointer hover:text-accent">Songs</li>
            <li className="hover:cursor-pointer hover:text-accent">Radio</li>
            <li className="hover:cursor-pointer hover:text-accent">Podcast</li>
          </ul>
        </div>
        <div className="grow">
          <h2 className="border-b pb-sm text-subhead text-center">Access</h2>
          <ul className="text-body flex flex-col gap-xl pt-xl items-center ">
            <li className="hover:cursor-pointer hover:text-accent">Explore</li>
            <li className="hover:cursor-pointer hover:text-accent">Artists</li>
            <li className="hover:cursor-pointer hover:text-accent">Playlist</li>
            <li className="hover:cursor-pointer hover:text-accent">Album</li>
            <li className="hover:cursor-pointer hover:text-accent">Trending</li>
          </ul>
        </div>
        <div className="grow">
          <h2 className="border-b pb-sm text-subhead text-center">Contact</h2>
          <ul className="text-body flex flex-col gap-xl pt-xl items-center ">
            <li className="hover:cursor-pointer hover:text-accent">About</li>
            <li className="hover:cursor-pointer hover:text-accent">Policy</li>
            <li className="hover:cursor-pointer hover:text-accent">Socials </li>
            <li className="hover:cursor-pointer hover:text-accent">Support</li>
          </ul>
        </div>
        <div className="grow flex flex-col gap-xl justify-center items-center">
          <h2 className="bg-linear-to-r from-accent from-0% to-accent-secondary to-120% bg-clip-text text-transparent pb-sm text-heading font-semibold ">
            Melodies
          </h2>
          <ul className="text-heading flex gap-xl items-center hover:cursor-pointer">
            <li>
              <FaFacebook />
            </li>
            <li>
              <FaInstagram />
            </li>
            <li>
              <FaTwitter />
            </li>
            <li>
              <FaPhoneAlt />
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
};

export default MainContent;
