import fs from "fs";
import path from "path";

export function getImageNames() {
  const dir = path.join(process.cwd(), "public/huddleBg");

  const huddleBg = fs.readdirSync(dir);
  console.log(huddleBg);
  

  return huddleBg.filter((huddleBg) =>
    /\.(png|jpe?g|gif|svg)$/.test(huddleBg)
  );
}