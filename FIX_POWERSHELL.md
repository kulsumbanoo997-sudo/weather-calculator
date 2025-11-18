# Fix PowerShell Execution Policy

Your PowerShell is blocking npm scripts. Here's how to fix it:

## Solution 1: Allow Scripts for Current User (Recommended)

Run this in PowerShell as Administrator:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then type `Y` when asked to confirm.

## Solution 2: If Solution 1 Doesn't Work

Run PowerShell as Administrator and use:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope LocalMachine
```

## Solution 3: Bypass for Single Session (Temporary)

If you don't want to change the policy permanently:

```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
```

This only works for the current PowerShell session.

## After Fixing

Close and reopen PowerShell, then verify:
```powershell
npm --version
```

## What Each Policy Means

- **RemoteSigned**: Allows local scripts (like npm) but requires downloaded scripts to be signed
- **Bypass**: No restrictions (for this session only)
- **Restricted**: Blocks all scripts (this is what you have now)

## If You Can't Change Policy

If you're on a work/school computer and can't change the policy:
1. Ask your IT administrator for help
2. Or use Command Prompt (cmd) instead of PowerShell:
   - Press Win+R, type `cmd`, press Enter
   - Use npm commands there (they work in cmd)

