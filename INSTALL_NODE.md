# Install Node.js First

The error "npm is not recognized" means Node.js is not installed on your computer.

## Step 1: Install Node.js

1. Go to: https://nodejs.org/
2. Download the **LTS version** (Long Term Support) - it's the green button
3. Run the installer (`.msi` file for Windows)
4. Follow the installation wizard:
   - Click "Next" through all steps
   - **Important**: Make sure "Add to PATH" is checked (it should be by default)
   - Click "Install"
5. Restart your terminal/PowerShell after installation

## Step 2: Verify Installation

After installing, open a NEW PowerShell/terminal window and run:
```powershell
node --version
npm --version
```

You should see version numbers. If you still get errors:
- Close ALL terminal windows
- Open a new one
- Try again

## Step 3: Then Install Project Dependencies

Once Node.js is installed, go back to your project folder and run:
```powershell
npm install
```

## Alternative: Use Chocolatey (if you have it)

If you have Chocolatey package manager installed:
```powershell
choco install nodejs-lts
```

## Troubleshooting

If npm is still not recognized after installing:
1. Close ALL terminal windows
2. Restart your computer
3. Open a new terminal
4. Try again

You can also try:
```powershell
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
```

Then try `npm --version` again.

