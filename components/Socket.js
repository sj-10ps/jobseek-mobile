import { io } from "socket.io-client";
import { IP } from "../Ip";
const socket=io(IP)
export default socket