const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
host: "sql3.freesqldatabase.com",
user: "sql3830490",
password: "YOUR_PASSWORD_HERE",
database: "sql3830490",
port: 3306
});

db.connect(err=>{
if(err) console.log("DB ERROR:", err);
else console.log("MySQL Connected");
});

app.get("/",(req,res)=>{
res.send("Earncity Backend is running");
});

app.listen(3000, ()=>{
console.log("Server running");
});
