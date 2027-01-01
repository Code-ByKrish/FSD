# Experiment 08: MongoDB CRUD Operations on `studentDB`

## Aim
To perform MongoDB CRUD operations on `studentDB.students`: insert 5 student records, find students older than 20, update a student's age, and delete one student.

## Requirements
- Visual Studio Code
- Node.js & npm
- `mongodb`, `dotenv`

## Procedure
1. Connect to `studentDB` and clear any previous demo records in `students`.
2. Insert 5 student documents using `insertMany()`.
3. Query students with `age > 20` using `find({ age: { $gt: 20 } })`.
4. Update `S101` (`Aarav Sharma`) age to `21` using `updateOne()` and `$set`.
5. Delete `S105` (`Kabir Mehta`) using `deleteOne()` and display remaining records.

## Execution Commands
```powershell
cd Experiment-08
npm install
npm test
```

## Sample Input
5 student records (`S101` to `S105`) with ages `19, 21, 22, 20, 23`.

## Expected Output
```text
--- STEP 1: INSERT 5 STUDENT RECORDS ---
Inserted 5 records.
--- STEP 2: FIND STUDENTS OLDER THAN 20 ---
Found 3 students with age > 20: [ Priya Patel, Rohan Verma, Kabir Mehta ]
--- STEP 3: UPDATE STUDENT AGE (Aarav Sharma -> 21) ---
Matched: 1, Modified: 1
Updated Student: { rollNo: 'S101', name: 'Aarav Sharma', age: 21, branch: 'CSE' }
--- STEP 4: DELETE ONE STUDENT (S105 - Kabir Mehta) ---
Deleted count: 1
Remaining Students: [ S101, S102, S103, S104 ]
```

## Result
Successfully executed and verified all MongoDB CRUD operations on `studentDB`.

## Short Viva Questions
1. **What does the `$gt` operator do in MongoDB?** Matches documents where the field value is greater than the specified value.
2. **What is the difference between `updateOne` and `updateMany`?** `updateOne` modifies only the first matching document; `updateMany` modifies all matching documents.
3. **Why do we use `$set` in `updateOne`?** To update specific fields without replacing the entire document.
