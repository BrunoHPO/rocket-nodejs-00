import {createReadStream} from "node:fs"
import {createInterface} from "node:readline"

const INPUT_FILE = "employee-access.log"

const rl = createInterface({
  input: createReadStream(INPUT_FILE, {encoding: "utf8"}),
  crlfDelay: Infinity,
})

rl.on("line", (line) =>{
  const parts = line.split(" ")
  console.log(parts)
})

rl.on("close", () => {
  console.log("FILE HAS FINISHED")
})

rl.on("error", (err) => {
  console.log("Error happened:")
  console.error(err)
})
