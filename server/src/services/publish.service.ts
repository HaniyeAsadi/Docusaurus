import { exec } from "child_process";
import { promisify } from "util";
import path from "path";

const execAsync = promisify(exec);


const PROJECT_ROOT = path.resolve(
  __dirname,
  "../../../"
);

console.log("PROJECT ROOT:", PROJECT_ROOT);


async function runCommand(command: string) {

  console.log("Running:", command);

  const { stdout, stderr } = await execAsync(
    command,
    {
      cwd: PROJECT_ROOT
    }
  );


  if (stdout) {
    console.log(stdout);
  }

  if (stderr) {
    console.error(stderr);
  }

}


export async function publishProject(version: string) {


  await runCommand(
    "npm run clear"
  );


  await runCommand(
    `npm run docusaurus docs:version ${version}`
  );


  await runCommand(
    "npm run build"
  );

}