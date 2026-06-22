import React, { useState } from "react";
import { EllipsisVertical } from "lucide-react";
import { Camera } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useUpdateProilePictureMutation } from "../queries/authQuery";
import Loader from "../components/customeui/Loader";
import { setLogin } from "../features/auth/authSlice";
import { Helmet } from "react-helmet-async";
const Profile = () => {
  const [imagePrev, setImagePrev] = useState("");
  const { user } = useSelector((state) => state.auth);
  const [updateProilePicture, { isLoading }] = useUpdateProilePictureMutation();
  const dispatch = useDispatch();
  const handleImage = (e) => {
    let file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      let base64image = reader.result;
      setImagePrev(base64image);
      handleUpload(file);
    };
  };

  const handleUpload = async (file) => {
    if (!file) return alert("Please select a file");

    const formData = new FormData();
    formData.append("profilePicture", file); // Append file

    const { res } = await updateProilePicture(formData);

    if (res.error) return toast.error(res?.error?.data?.message);
    if (res?.data) {
      toast.success("Saved changes");
      dispatch(setLogin(res?.data?.data));
    }
  };

  return (
    <div>
      <Helmet>
        <title>profile @{user?.username}</title>
        <meta name="description" content="Profile page" />
        <meta name="keywords" content="React, Redux, Vite, RTK Query, SEO" />
      </Helmet>
      <div className="w-[80%] max-md:w-full  mx-auto border border-slate-500 bg-black/5 text-white shadow-md rounded-xl overflow-hidden">
        {/* Cover Image */}
        <div className="h-28 bg-gradient-to-r from-orange-200 to-pink-200"></div>

        {/* Profile Section */}
        <div className="p-6 relative flex flex-col items-start">
          <div className="w-24 h-24 -mt-12 relative">
            <img
              src={
                imagePrev ||
                user?.avatar ||
                "https://randomuser.me/api/portraits/women/1.jpg"
              }
              alt="Profile"
              className="w-full rounded-full border-4 border-white "
            />

            <label
              htmlFor="choosePhoto"
              className="size-8 rounded-full absolute bg-black/90 flex items-center justify-center bottom-0 right-0 cursor-pointer border border-slate-400"
            >
              {isLoading ? <Loader /> : <Camera size={18} />}
            </label>
            <input
              type="file"
              id="choosePhoto"
              name="profilePhoto"
              className="hidden"
              onChange={handleImage}
            />
          </div>
          <h2 className="text-xl font-semibold mt-2">{user?.name}</h2>
          <p className="text-gray-300 flex items-center gap-1">
            🇺🇸 Los Angeles, United States
          </p>

          <p className="text-gray-300 text-sm">
            @{user?.username} • <strong>Lead product designer at Google</strong>{" "}
            • Full-time
          </p>

          {/* Buttons */}
          <div className="mt-4 flex gap-3">
            <button className="border px-4 py-1 rounded-lg text-gray-700 hover:bg-gray-100">
              Message
            </button>
            <button className="bg-blue-600 text-white px-4 py-1 rounded-lg hover:bg-blue-700">
              Share profile
            </button>
          </div>

          {/* More Options */}
          <div className="absolute top-4 right-4 text-gray-500 cursor-pointer">
            <EllipsisVertical />
          </div>
        </div>

        {/* Skills Section */}
        <div className="p-4 border-t">
          <h3 className="text-lg font-semibold mb-2">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {[
              "Product Design",
              "UX Design",
              "Google Analytics",
              "SEO Content",
              "Customer Service",
              "UI Design",
              "Design Strategy",
              "Web-Development",
              "Integrated Design",
              "Front End",
            ].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 bg-gray-100 rounded-lg text-sm text-gray-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
