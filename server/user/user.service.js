const db = require("../helper/db.js");
const helper = require("../helper/helper.js");

const user = {
  async addUser(req, res, next) {
    const usud_id = await helper.generate_usud_id();
    const {
      first_name,
      middle_name,
      last_name,
      age,
      mobileno,
      city,
      state,
      country,
      postcode,
    } = req.body;
    //  usud_id | first_name | middle_name | last_name | age | mobileno | city | state | country | postcode
    const useradd_query = `INSERT INTO usud(usud_id, first_name, middle_name, last_name, age, mobileno, city, state, country, postcode) VALUES($1, $2,$3, $4, $5, $6, $7, $8, $9, $10) RETURNING *`;
    const values = [
      usud_id,
      first_name,
      middle_name,
      last_name,
      age,
      mobileno,
      city,
      state,
      country,
      postcode,
    ];

    const rows = await db.query(useradd_query, values);
    return { status: 200, data: rows.rows, code: 1 };
  },
  async getUsers(req, res, next) {},
};
module.exports = user;
