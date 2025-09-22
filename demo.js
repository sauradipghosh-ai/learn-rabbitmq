import { exec } from "child_process";

exec("ls -la", (error, stdout, stderr) => {
  if (error) {
    console.error("Error:", error);
    return;
  }
  console.log("Output:", stdout);
});