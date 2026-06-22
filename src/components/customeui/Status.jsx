import React from "react";

const Status = () => {
  return (
    <div className=" text-white p-6 rounded-xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      {/* Stats Section */}
      <div className="flex gap-10 text-center">
        <div>
          <p className="text-sm text-start text-gray-400">Artwork</p>
          <p className="text-5xl max-sm:text-2xl font-bold">27k+</p>
        </div>
        <div>
          <p className="text-sm text-start text-gray-400">Auction</p>
          <p className="text-5xl max-sm:text-2xl font-bold">25k+</p>
        </div>
        <div>
          <p className="text-sm text-start text-gray-400">Artist</p>
          <p className="text-5xl max-sm:text-2xl font-bold">12k+</p>
        </div>
      </div>

      {/* Profile Images Section */}
      <div className="flex  flex-col gap-4">
        <div>
          <p className="text-sm text-start text-gray-400">Art</p>
          <p className="text-xl max-sm:text-sm font-bold">3.4 ETH</p>
        </div>
        <div className="flex -space-x-3">
          {[
            "https://randomuser.me/api/portraits/men/1.jpg",
            "https://randomuser.me/api/portraits/men/1.jpg",
            "https://randomuser.me/api/portraits/men/1.jpg",
            "https://randomuser.me/api/portraits/men/1.jpg",
            "https://randomuser.me/api/portraits/men/1.jpg",
          ].map((src, index) => (
            <img
              key={index}
              src={src}
              alt="user"
              className="w-10 h-10 rounded-full border-2 border-black"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Status;
