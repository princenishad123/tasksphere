import React from "react";

const TrendingNFT = () => {
  const images = [
    "https://randomuser.me/api/portraits/men/1.jpg",
    "https://randomuser.me/api/portraits/men/1.jpg",
    "https://randomuser.me/api/portraits/men/1.jpg",
    "https://randomuser.me/api/portraits/men/1.jpg",
  ];

  return (
    <div className="bg-black/5 border dark:text-white p-10 rounded-xl max-w-6xl mx-auto flex flex-col md:flex-row gap-10">
      {/* Left Side - Images Grid */}
      <div className="grid grid-cols-2 gap-4">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt="NFT"
            className="w-full h-40 md:h-48 object-cover rounded-2xl"
          />
        ))}
      </div>

      {/* Right Side - Text Content */}
      <div className="flex flex-col justify-center gap-10">
        <p className="text-green-400 text-sm">Popular Item</p>
        <h2 className="text-5xl font-bold">
          Hot Trending <br /> On This Week.
        </h2>
        <p className="text-gray-400 mt-4">
          Various kinds of NFTs that are trending. The trend will be reset every
          week. Don’t miss out on the best NFTs every week.
        </p>
        <button className="mt-6 text-white flex items-center gap-2 cursor-pointer">
          See all <span className="text-xl ">→</span>
        </button>
      </div>
    </div>
  );
};

export default TrendingNFT;
