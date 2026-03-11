import { useState } from "react";

export default function PersonalDetailsForm({ data, setData }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({
      ...data,
      [name]: value,
    });
  };

  return (
    <form>
      <h2>Personal Details</h2>
      <label>
        Full name
        <input
          type="text"
          name="fullName"
          placeholder="John Doe"
          value={data.fullName}
          onChange={handleChange}
        />
      </label>
      <label>
        Email
        <input
          type="email"
          name="email"
          placeholder="john.doe@example.com"
          value={data.email}
          onChange={handleChange}
        />
      </label>
      <label>
        Phone number
        <input
          type="tel"
          name="phoneNb"
          placeholder="+777 77 77 77"
          value={data.phoneNb}
          onChange={handleChange}
        />
      </label>
      <label>
        Address
        <input
          type="text"
          name="address"
          placeholder="City, Country"
          value={data.address}
          onChange={handleChange}
        />
      </label>
    </form>
  );
}
