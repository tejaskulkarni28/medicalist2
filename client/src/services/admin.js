import axios from "axios";
import codes from "../utils/codes";
const adminServices = {
  async addUser(e, formData) {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3001/user/adduser",
        formData
      );
      if (response.data.code === codes.submitted) {
        return "User added successfully";
      } else if (response.data.code === codes.pending) {
        return "Submission is pending...";
      } else {
        return "Something went wrong";
      }
    } catch (error) {
      console.log("Error sending user data: ", error);
    }
  },
};

export default adminServices;
