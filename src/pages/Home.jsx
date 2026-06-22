import MyButton from "../components/customeui/MyButton";
import RotatingCircles from "../components/customeui/RotatingCircles";
import { Button } from "../components/ui/button";
import React from "react";
import { Sparkle } from "lucide-react";
import Status from "../components/customeui/Status";
import TrendingNFT from "../components/customeui/TrendingNFT";
import { Helmet } from "react-helmet-async";
const Home = () => {
  return (
    <div>
      <Helmet>
        <title>Home - TaskSphere</title>
        <meta name="description" content="Welcome to my website." />
        <meta name="keywords" content="React, Redux, Vite, RTK Query, SEO" />
      </Helmet>
      <section className="flex items-center py-4 justify-center gap-16 flex-wrap">
        <div>
          <h1 className="max-sm:text-3xl max-sm:mt-4 text-center md:text-8xl text-gray-200 font-bold">
            Efficient{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 text-transparent bg-clip-text">
              Team
            </span>{" "}
            Collaboration
          </h1>
        </div>
        <div>
          <RotatingCircles />
        </div>

        <div className="max-sm:px-4">
          <div className="flex flex-col justify-center gap-4 my-4">
            <p className="text-green-400 text-xl">Popular Projects</p>
            <h2 className="text-4xl font-bold mt-2">
              Top High-level Projcets <br /> On This Week.
            </h2>
            <p className="text-gray-400 mt-4">
              Various kinds of NFTs that are trending. The trend will be reset
              every week. Don’t miss out on the best NFTs every week.
            </p>
          </div>
        </div>
      </section>

      <div className="w-full h-20  border -rotate-4 my-20 flex items-center overflow-hidden justify-center bg-black/5">
        <ul className="flex justify-center items-center gap-4">
          <li className="flex items-center text-nowrap text-xl gap-4">
            Fast Groth <Sparkle />
          </li>
          <li className="flex items-center text-nowrap text-xl gap-4">
            Team Manage <Sparkle />
          </li>
          <li className="flex items-center text-nowrap text-xl gap-4">
            create product <Sparkle />
          </li>
          <li className="flex items-center text-nowrap text-xl gap-4">
            Awesome <Sparkle />
          </li>
          <li className="flex items-center text-nowrap text-xl gap-4">
            Work Togethor <Sparkle />
          </li>
          <li className="flex items-center text-nowrap text-xl gap-4">
            Fast Groth <Sparkle />
          </li>
          <li className="flex items-center text-nowrap text-xl gap-4">
            Fast Groth <Sparkle />
          </li>
          <li className="flex items-center text-nowrap text-xl gap-4">
            Fast Groth <Sparkle />
          </li>
          <li className="flex items-center text-nowrap text-xl gap-4">
            Fast Groth <Sparkle />
          </li>
        </ul>
      </div>

      {/* status */}
      <div className="sm:w-4/5 px-16 mx-auto border h-auto  my-20 rounded-4xl">
        <Status />
      </div>

      <section>
        <TrendingNFT />
      </section>
    </div>
  );
};

export default Home;
