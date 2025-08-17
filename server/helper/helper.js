const db = require("../helper/db");
const helper = {
  incrementByOne(number) {
    return number ? number + 1 : number;
  },
  async generate_usud_id() {
    try {
      const query = await db.query("SELECT max(usud_id) as usud_id FROM usud");
      if (query.rows.length > 0) {
        return helper.incrementByOne(query.rows[0].usud_id);    
      }
      return { status: 200, message: "generating usud_id failed!" };
    } catch (error) {
      if (error) {
        return {
          status: 200,
          message: "Something went wrong in generate_usud_id function",
          error: error,
        };
      }
    }
  },
};

module.exports = helper;
