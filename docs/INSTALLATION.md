# Installation Guide

## Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

## Installation Steps

### 1. Clone or Download the Project

```bash
git clone <repository-url>
cd test
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- Jest (testing framework)
- All required dev dependencies

### 3. Verify Installation

Run the test suite to verify everything is working:

```bash
npm test
```

You should see all 19 tests passing.

## Troubleshooting

### Issue: `npm install` fails

**Solution**: Make sure you have Node.js and npm installed:
```bash
node --version
npm --version
```

If not installed, download from [nodejs.org](https://nodejs.org/)

### Issue: Tests fail to run

**Solution**: Ensure all dependencies are installed:
```bash
rm -rf node_modules package-lock.json
npm install
npm test
```

### Issue: Permission errors

**Solution**: You may need to use sudo (Linux/Mac):
```bash
sudo npm install
```

Or fix npm permissions: [npm docs](https://docs.npmjs.com/resolving-eacces-permissions-errors-when-installing-packages-globally)
