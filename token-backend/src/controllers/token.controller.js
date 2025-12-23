const pool = require("../config/db");
const redis = require("../config/redis");
const { getIO } = require("../config/socket");

exports.generateToken = async (req,res)=>{
  const io = getIO();
  const today = new Date().toISOString().slice(0,10);

  const last = await pool.query(
    "SELECT number FROM tokens WHERE date=$1 ORDER BY number DESC LIMIT 1",
    [today]
  );

  const nextNumber = last.rows[0]?.number + 1 || 1;

  const result = await pool.query(
    "INSERT INTO tokens(number,date,status) VALUES($1,$2,'waiting') RETURNING *",
    [nextNumber, today]
  );

  io.emit("token:new", result.rows[0]);
  res.json(result.rows[0]);
};
