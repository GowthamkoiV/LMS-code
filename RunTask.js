// const { exec } = require('child_process');

// /**
//  * Runs the scheduled task to start the Node.js server under 'lms' user.
//  */
// function runNodeServerAsLMS() {
//   const taskName = '\\LMSBackend_Task'; // Note the leading backslash
//   const username = 'VDT-LMS\\Administrator';
//   const password = 'Vinformax@560066';
//   //const command = `schtasks /run /tn "${taskName}" /s "${username.split('\\')[0]}" /u "${username}" /p "${password}"`;
//   //const command = `powershell -Command "Start-ScheduledTask -TaskName 'LMSBackend_Task'"`;

//   exec(`"schtasks /run /tn "\\LMSBackend_Task"`, (error, stdout, stderr) => {
//     if (error) {
//       console.error(`❌ Failed to run task "${taskName}":`, error.message);
//       return;
//     }

//     if (stderr) {
//       console.warn(`⚠️ Task stderr:`, stderr);
//     }

//     console.log(`✅ Task "${taskName}" triggered successfully.`);
//     console.log(stdout);
//   });
// }

// // Run the function
// runNodeServerAsLMS();


// const { exec } = require('child_process');
// const { promisify } = require('util');
// const execAsync = promisify(exec);

// async function runTask() {
//   try {
//     // Try simple execution first
//     await execAsync('schtasks /run /tn "\\LMSBackend_Task"');
//     console.log('Task started successfully');
//   } catch (error) {
//     console.error('Standard method failed, trying alternative...');
    
//     try {
//       // Try PowerShell method
//       await execAsync(`powershell -command `
//         + `"$task = Get-ScheduledTask -TaskName 'LMSBackend_Task'; `
//         + `if ($task.State -eq 'Ready') { Start-ScheduledTask -TaskName 'LMSBackend_Task' }"`);
//       console.log('Task started via PowerShell');
//     } catch (psError) {
//       console.error('All methods failed:');
//       console.error('- Standard error:', error.message);
//       console.error('- PowerShell error:', psError.message);
//       console.log('\nTroubleshooting steps:');
//       console.log('1. Verify task exists: schtasks /query /tn "\\LMSBackend_Task"');
//       console.log('2. Check permissions: icacls "C:\\Windows\\System32\\Tasks\\LMSBackend_Task"');
//       console.log('3. Try running as admin: runas /user:Administrator "schtasks /run /tn \\"\\LMSBackend_Task\\""');
//     }
//   }
// }

// runTask();

// const { exec } = require('child_process');

// const adminUsername = `Administrator`;
// const adminPassword = `Vinformax@560066`;
// const npmPath = 'C:\\Program Files\\nodejs\\npm.cmd';
// const scriptToRun = 'lms_dev'; // Path to the script you want to run

// if (!adminUsername || !adminPassword) {
//     console.error('Administrator username or password not found in environment variables.');
//     process.exit(1);
// }

// const command = `runas /user:${adminUsername} /savecred "${npmPath} run ${scriptToRun}"`;
// console.log(`Stdout 1 : ${command}`);
// exec(command, (error, stdout, stderr) => {
//     if (error) {
//         console.error(`Error running script as Administrator: ${error}`);
//         return;
//     }
//     console.log(`Stdout: ${stdout}`);
//     console.error(`Stderr: ${stderr}`);
// });

// const { exec } = require('child_process');

// const adminUsername = `Administrator`;
// const adminPassword = `Vinformax@560066`;
// const scriptToRun = 'lms_dev'; // This script is running the runas command

// if (!adminUsername || !adminPassword) {
//     console.error('Administrator username or password not found in environment variables.');
//     process.exit(1);
// }

// const npmPath = 'C:\\Program Files\\nodejs\\npm.cmd';
// const command = `runas /user:${adminUsername} /savecred "cmd /c \\"${npmPath}\\" \\"run lms_dev\\""`;

// exec(command, (error, stdout, stderr) => {
//     if (error) {
//         console.error(`Error running script as Administrator: ${error}`);
//         return;
//     }
//     console.log(`Stdout: ${stdout}`);
//     console.error(`Stderr: ${stderr}`);
// });

// const { exec } = require('child_process');

// const adminUsername = `Administrator`;
// const adminPassword = `Vinformax@560066`;
// const scriptToRun = 'your_script.js'; // This script is running the runas command

// if (!adminUsername || !adminPassword) {
//     console.error('Administrator username or password not found in environment variables.');
//     process.exit(1);
// }
//  const npmPath = 'C:\\Program Files\\nodejs\\npm.cmd';
// //const command = `runas /user:${adminUsername} /savecred "echo Hello from admin"`;
// //const command =  `runas /user:${adminUsername} /savecred "cmd /c echo hi && pause"`;  // working
// const command =  `runas /user:${adminUsername} /savecred "cmd /c \\"${npmPath}\\" \\"run lms_dev\\" && pause "`;  // working

// exec(command, (error, stdout, stderr) => {
//     if (error) {
//         console.error(`Error running script as Administrator: ${error}`);
//         return;
//     }
//     console.log(`Stdout: ${stdout}`);
//     console.error(`Stderr: ${stderr}`);
// });

// const { exec } = require('child_process');

// const adminUsername = `Administrator`;
// const adminPassword = `Vinformax@560066`;

// if (!adminUsername || !adminPassword) {
//     console.error('Administrator username or password not found.');
//     process.exit(1);
// }

// const npmPath = 'C:\\Program Files\\nodejs\\npm.cmd';
// //const command = `runas /user:${adminUsername} /savecred "cmd /c \\"\\"${npmPath}\\" run lms_dev && pause\\""`;
// const command = `Start-Process -Verb RunAs -FilePath "C:\Program Files\nodejs\npm.cmd" -ArgumentList "--prefix", "D:\lms-backend", "run", "lms_dev"`;

// exec(command, (error, stdout, stderr) => {
//     if (error) {
//         console.error(`Error running script as Administrator: ${error}`);
//         return;
//     }
//     console.log(`Stdout: ${stdout}`);
//     console.error(`Stderr: ${stderr}`);
// });

// const { exec } = require('child_process');

// const adminUsername = `Administrator`;
// const adminPassword = `Vinformax@560066`;

// if (!adminUsername || !adminPassword) {
//     console.error('Administrator username or password not found.');
//     process.exit(1);
// }

// const npmPath = 'C:\\Program Files\\nodejs\\npm.cmd';
// const projectPath = 'D:\\lms-backend';

// const command = `powershell -Command "Start-Process -Verb RunAs -FilePath '${npmPath}' -ArgumentList '--prefix', '${projectPath}', 'run', 'lms_dev'"`;

// exec(command, (error, stdout, stderr) => {
//     if (error) {
//         console.error(`Error running script as Administrator: ${error}`);
//         return;
//     }
//     console.log(`Stdout: ${stdout}`);
//     console.error(`Stderr: ${stderr}`);
// });

// const { exec } = require('child_process');

// const taskName = 'RunLmsDevAdmin'; // The name you gave your scheduled task
// const command = `schtasks /run /tn "${taskName}"`;

// exec(command, (error, stdout, stderr) => {
//     if (error) {
//         console.error(`Error running scheduled task: ${error}`);
//         return;
//     }
//     console.log(`Stdout: ${stdout}`);
//     console.error(`Stderr: ${stderr}`);
// });


// const { exec } = require('child_process');

// const adminUsername = `Administrator`;
// const adminPassword = `Vinformax@560066`; // Still good to have for other methods, or if you revert

// // This is the name of your scheduled task
// const taskName = "RunLmsDevAdmin";

// // PowerShell command to start the task
// // Using -Force to try and bypass potential issues, though the core problem is likely permissions
// const powerShellCommand = `Start-ScheduledTask -TaskName "${taskName}"`;

// // Construct the command to run PowerShell
// // Ensure you use single quotes around the entire PowerShell command for exec
// const command = `powershell.exe -Command "${powerShellCommand}"`;

// exec(command, (error, stdout, stderr) => {
//     if (error) {
//         console.error(`Error running scheduled task from PowerShell: ${error}`);
//         console.error(`Stderr: ${stderr}`); // Log stderr as it often contains the real error
//         return;
//     }
//     console.log(`Stdout: ${stdout}`);
//     console.error(`Stderr: ${stderr}`);
// });

// const { exec } = require('child_process');

// exec('schtasks /Run /TN "RunLmsDevAdmin"', (error, stdout, stderr) => {
//     if (error) {
//         console.error(`❌ Error running scheduled task: ${error.message}`);
//         console.error(`Stderr: ${stderr}`);
//         return;
//     }
//     console.log(`✅ Scheduled task started successfully.`);
//     console.log(`Stdout: ${stdout}`);
// });

// const { exec } = require('child_process'); // <--- ADD THIS LINE BACK!

// // ... (rest of your code for event logging)

// const eventSource = "Windows PowerShell"; // Or your custom source
// const eventId = 999; // Matches your scheduled task trigger
// const logName = "Application";
// const message = "Triggering RunLmsDevAdmin task via event log.";

// // Command to log an event.
// const command = `eventcreate /L ${logName} /SO "${eventSource}" /T INFORMATION /ID ${eventId} /D "${message}"`;

// exec(command, (error, stdout, stderr) => {
//     if (error) {
//         console.error(`Error logging event: ${error}`);
//         console.error(`Stderr: ${stderr}`);
//         return;
//     }
//     console.log(`Event logged. Stdout: ${stdout}`);
//     console.error(`Stderr: ${stderr}`);
//     console.log("Scheduled task trigger initiated via event log.");
// });

const { exec } = require('child_process');

const adminUsername = `Administrator`;
const adminPassword = `Vinformax@560066`; // This is still technically in the code, but only used for the first manual runas to save creds

if (!adminUsername || !adminPassword) {
    console.error('Administrator username or password not found.');
    process.exit(1);
}

const npmPath = 'C:\\Program Files\\nodejs\\npm.cmd';
const projectPath = 'D:\\lms_w_e\\lms-backend'; // Your project root

// CORRECTED: Use template literals (backticks) and ${} for variable interpolation
// Ensure backslashes are correctly escaped within the arguments for cmd.exe
const command = `runas /user:${adminUsername} /savecred "cmd /c \\"\\"${npmPath}\\" --prefix \\"${projectPath}\\" run lms_dev\\""`;

exec(command, (error, stdout, stderr) => {
    if (error) {
        console.error(`Error running script as Administrator: ${error}`);
        console.error(`Stderr: ${stderr}`); // Log stderr for more details
        return;
    }
    console.log(`Stdout: ${stdout}`);
    console.error(`Stderr: ${stderr}`);
});