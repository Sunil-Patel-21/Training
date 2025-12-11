import React, { useState } from "react";
import { FaEyeSlash } from "react-icons/fa";
import { FaEye } from "react-icons/fa";

function Form() {
  const [checkedPass, setCheckPass] = useState(true);
  const [data, setData] = useState({
    username: "",
    email: "",
    mobile: "",
    password: "",
    hobbies: [],
    gender: "",
    city: "",
  });

  const [displayData, setDisplayData] = useState({
    username: "",
    email: "",
    mobile: "",
    password: "",
    hobbies: [],
    gender: "",
    city: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !data.username ||
      !data.email ||
      !data.mobile ||
      !data.gender ||
      !data.city ||
      !data.hobbies ||
      !data.password
    ) {
      alert("All fields are required!");
      return;
    }
    setDisplayData({
      username: data.username,
      email: data.email,
      mobile: data.mobile,
      password: data.password,
      hobbies: data.hobbies,
      gender: data.gender,
      city: data.city,
    });

    setData({
      username: "",
      email: "",
      mobile: "",
      password: "",
      hobbies: [],
      gender: "",
      city: "",
    });
  };

  const handleReset = () => {
    setData({
      username: "",
      email: "",
      mobile: "",
      password: "",
      hobbies: [],
      gender: "",
      city: "",
    });
  };

  const handleHobbies = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setData({ ...data, hobbies: [...data.hobbies, value] });
    } else {
      setData({
        ...data,
        hobbies: data.hobbies.filter((hobby) => hobby !== value),
      });
    }
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white p-5 rounded-2xl w-[50%] flex flex-col gap-5">
      <h1 className="text-3xl text-center">Form Handling</h1>

      <form onSubmit={handleSubmit}>
        {/* Username */}
        <div className="flex flex-col gap-2">
          <label htmlFor="username" className="text-2xl font-medium mt-1">
            Username:
          </label>
          <input
            value={data.username}
            onChange={handleChange}
            name="username"
            id="username"
            className="p-2 text-xl border-2 border-gray-400 rounded-md"
            type="text"
            placeholder="Enter Your Name"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-2xl font-medium mt-1">
            Email:
          </label>
          <input
            id="email"
            name="email"
            value={data.email}
            onChange={handleChange}
            className="p-2 text-xl border-2 border-gray-400 rounded-md"
            type="email"
            placeholder="Enter Your Email"
          />
        </div>

        {/* Mobile */}
        <div className="flex flex-col gap-2">
          <label htmlFor="mobile" className="text-2xl font-medium mt-1">
            Mobile No:
          </label>
          <input
            id="mobile"
            value={data.mobile}
            name="mobile"
            onChange={handleChange}
            className="p-2 text-xl border-2 border-gray-400 rounded-md"
            type="number"
            placeholder="Enter Your Mobile Number"
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-2xl font-medium mt-1">
            Password:
          </label>
          <div className="w-full relative">
            <input
              id="password"
              value={data.password}
              name="password"
              onChange={handleChange}
              className="p-2 text-xl border-2 border-gray-400 rounded-md w-full"
              type={`${checkedPass ? "password" : "text"}`}
              placeholder="Enter Your Password"
            />{" "}
            <span
              className="cursor-pointer absolute right-4 top-1/2 transform -translate-y-1/2"
              onClick={() => setCheckPass(!checkedPass)}
            >
              {checkedPass ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
        </div>

        {/* Gender Radio */}
        <div className="flex flex-col gap-2">
          <label className="text-2xl font-medium mt-1">Gender:</label>

          <div className="flex gap-5 text-xl">
            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={data.gender === "Male"}
                onChange={handleChange}
              />{" "}
              Male
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={data.gender === "Female"}
                onChange={handleChange}
              />{" "}
              Female
            </label>
          </div>
        </div>

        {/* Hobbies Checkbox */}
        <div className="flex flex-col gap-2">
          <label className="text-2xl font-medium mt-1">Hobbies:</label>

          <div className="flex gap-4 text-xl">
            <label>
              <input
                type="checkbox"
                value="Cricket"
                checked={data.hobbies.includes("Cricket")}
                onChange={handleHobbies}
              />{" "}
              Cricket
            </label>

            <label>
              <input
                type="checkbox"
                value="Football"
                checked={data.hobbies.includes("Football")}
                onChange={handleHobbies}
              />{" "}
              Football
            </label>

            <label>
              <input
                type="checkbox"
                value="Chess"
                checked={data.hobbies.includes("Chess")}
                onChange={handleHobbies}
              />{" "}
              Chess
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="city" className="text-2xl font-medium mt-1">
            City:
          </label>

          <select
            id="city"
            name="city"
            value={data.city}
            onChange={handleChange}
            className="p-2 text-xl border-2 border-gray-400 rounded-md"
          >
            <option value="">Select City</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Pune">Pune</option>
            <option value="Surat">Surat</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-2 w-full">
          <input
            className="p-2 text-2xl w-[50%] bg-orange-500 cursor-pointer text-white border-2 border-gray-400 rounded-md"
            type="submit"
            value={"Submit"}
          />

          <input
            onClick={handleReset}
            className="p-2 text-2xl w-[50%] bg-orange-500 cursor-pointer text-white border-2 border-gray-400 rounded-md"
            type="reset"
            value={"Reset"}
          />
        </div>
      </form>

      {/* Display Data */}
      <div className="text-2xl mt-5 mb-5 p-2">
        <p className="text-center font-bold">Data</p>

        <p>
          username: <span className="font-medium">{displayData.username}</span>
        </p>
        <p>
          email: <span className="font-medium">{displayData.email}</span>
        </p>
        <p>
          mobile: <span className="font-medium">{displayData.mobile}</span>
        </p>

        <p>
          password: <span className="font-medium">{displayData.password}</span>
        </p>

        <p>
          gender: <span className="font-medium">{displayData.gender}</span>
        </p>

        <p>
          hobbies:{" "}
          <span className="font-medium">{displayData.hobbies.join(", ")}</span>
        </p>

        <p>
          city: <span className="font-medium">{displayData.city}</span>
        </p>
      </div>
    </div>
  );
}

export default Form;
