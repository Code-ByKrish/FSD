# Experiment 02: File System (`fs`) CRUD Operations

## Aim
To perform File CRUD (Create, Read, Update, Delete) operations using the Node.js `fs` module with both synchronous and asynchronous methods.

## Requirements
- Visual Studio Code
- Node.js & npm
- Built-in `fs`, `fs/promises`, and `path` modules

## Procedure
1. Use `fs.writeFileSync`, `fs.readFileSync`, `fs.appendFileSync`, and `fs.unlinkSync` for synchronous file CRUD.
2. Use `fs/promises` (`writeFile`, `readFile`, `appendFile`, `unlink`) with `async/await` for asynchronous file CRUD.
3. Verify file deletion after each cycle.

## Execution Commands
```powershell
cd Experiment-02
npm start
```

## Sample Input
Filenames configured in `.env`:
```env
SYNC_FILE=sync-student-note.txt
ASYNC_FILE=async-student-note.txt
```

## Expected Output
```text
[SYNC CREATE] Created file: sync-student-note.txt
[SYNC READ] Initial file contents: ...
[SYNC UPDATE] Appended new details to file.
[SYNC DELETE] Deleted file: sync-student-note.txt
[SYNC VERIFY] File exists after delete? false
[ASYNC CREATE] Created file: async-student-note.txt
...
[ASYNC VERIFY] File exists after delete? false
All File System CRUD operations completed successfully.
```

## Result
Successfully performed and verified synchronous and asynchronous file CRUD operations using the Node.js `fs` module.

## Short Viva Questions
1. **Why are asynchronous `fs` methods preferred in web servers?** They do not block the single-threaded Event Loop while waiting for disk I/O.
2. **Which method is used to append data without overwriting a file?** `fs.appendFile()` / `fs.appendFileSync()`.
3. **Which method deletes a file in Node.js?** `fs.unlink()` / `fs.unlinkSync()`.
