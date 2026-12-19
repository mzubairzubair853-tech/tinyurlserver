
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { ConnectMongoDb } from "./Utils/mongodb.js";
import URLRoute from "./Routes/url.js";
import {verifyJWT,signJWT} from "./Utils/jwt.js"


import dns from "node:dns/promises";
dns.setServers(["1.1.1.1","8.8.8.8"]);

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

ConnectMongoDb();
app.use(cors());
app.use(express.json())
app.use("/user",Userroute);

app.use("/", URLRoute);

app.listen(5050, () => {
  console.log("I am working on PORT 5050");
});

const token=signJWT({
  name:"Ali",
  id:"1234"
})

console.log(token)
console.log(verifyJWT("hdjshjhjwgyegnkskkoieuwhkksotfsfvnefpeotuuhbdwjkwokwjhdiwiwkpwprjjfijdjhdhuwhyeyehdhhdiidj"))
