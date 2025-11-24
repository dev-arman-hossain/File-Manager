import * as readline from "node:readline/promises";
import { stdin, stdout } from "node:process";


const rl = readline.createInterface({
  input: stdin,
  output: stdout,
});



async function menu() {
  console.log("File Manager Menu\n");

  const options = [
    "Create File",
    "Read File",
    "Write to File",
    "Delete File",
    "Delete Folder",
    "Exit",
  ];

  options.forEach((option, i) => {console.log(`${i + 1}. ${option}`)});

  const answer = await rl.question("\nSelect an option: ");
  
    switch (answer) {
        case "1":
            createFile();
      
    }
}

menu();
