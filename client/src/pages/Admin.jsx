import adminStyles from "./admin.module.css";
import { useState } from "react";
import adminServices from "../services/admin";
const Admin = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    middle_name: "",
    last_name: "",
    age: "",
    mobileno: "",
    postcode: "",
    city: "",
    state: "",
    country: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await adminServices.addUser(e, formData);
      alert(result);
    } catch (error) {
      console.log("Error while sending formData to services page");
    }
  };
  return (
    <>
      <div className={adminStyles.container}>
        <div className={adminStyles.content}>
          <label>Add User</label>
          <input
            type="text"
            placeholder="First name"
            name="first_name"
            onChange={handleChange}
          ></input>
          <input
            type="text"
            placeholder="Middle name"
            name="middle_name"
            onChange={handleChange}
          ></input>
          <input
            type="text"
            placeholder="Last name"
            name="last_name"
            onChange={handleChange}
          ></input>
          <input
            type="text"
            name="age"
            placeholder="Age"
            onChange={handleChange}
          />
          <input
            type="text"
            name="mobileno"
            placeholder="Mobile number"
            onChange={handleChange}
          />
          <input
            type="text"
            name="postcode"
            placeholder="Postcode"
            onChange={handleChange}
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            onChange={handleChange}
          />
          <input
            type="text"
            name="state"
            placeholder="Maharashtra"
            onChange={handleChange}
          />
          <input
            type="text"
            name="country"
            placeholder="India"
            onChange={handleChange}
          />
          <button onClick={handleSubmit}>Submit</button>
        </div>
      </div>
    </>
  );
};

export default Admin;
