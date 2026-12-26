# Smart Traffic Fine Management System

A project for keeping track of vehicles, drivers, traffic fines and payments. There are two versions: a C++ console program and a set of web pages that do the same job in the browser.

All the names, number plates and phone numbers in the sample data are made up.

## What it does

- Registers vehicles and drivers
- Issues fines (challans) for violations such as speeding, not wearing a helmet or jumping a red light
- Records payments and marks fines as paid
- Shows a receipt for each fine
- Shows totals for fines issued, paid and pending

## Web version

Open `web/login.html` in a browser, or double-click `Launch_Web_System.bat` on Windows to go straight to the dashboard. Nothing needs installing.

Records are kept in the browser's `localStorage`, so they stay on your computer. Clearing your browser data deletes them.

The login page is only for show and doesn't check the password.

## C++ version

You need a C++ compiler such as g++.

```bash
cd cpp
g++ *.cpp -o traffic
./traffic
```

Log in with `admin` and `admin123`. You get three attempts. Records are saved as text files in the folder you run it from.

Each violation type is a class that inherits from `Violation`, and `FileManager` handles reading and writing the text files.

## Folders

| Path | Contents |
| --- | --- |
| `web/` | Web pages, styles and script |
| `cpp/` | C++ source code |
| `data/` | Sample records |

The login is hard-coded, so don't use this to store real people's details.
