const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');

const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [key, ...rest] = trimmed.split('=');
    if (key && !process.env[key]) {
      process.env[key] = rest.join('=').trim();
    }
  }
}

const syncFilePath = path.join(__dirname, process.env.SYNC_FILE || 'sync-student-note.txt');
const asyncFilePath = path.join(__dirname, process.env.ASYNC_FILE || 'async-student-note.txt');

function runSyncCRUD() {
  console.log('====================================================');
  console.log('PART 1: SYNCHRONOUS FILE CRUD OPERATIONS');
  console.log('====================================================');

  fs.writeFileSync(syncFilePath, 'Student: Aarav Sharma\nCourse: B.Tech CSE Sem 3\n', 'utf8');
  console.log(`[SYNC CREATE] Created file: ${path.basename(syncFilePath)}`);

  const initialContent = fs.readFileSync(syncFilePath, 'utf8');
  console.log('[SYNC READ] Initial file contents:\n' + initialContent.trim());

  fs.appendFileSync(syncFilePath, 'Subject: Full Stack Development\nStatus: Active\n', 'utf8');
  console.log('[SYNC UPDATE] Appended new details to file.');

  const updatedContent = fs.readFileSync(syncFilePath, 'utf8');
  console.log('[SYNC READ AFTER UPDATE] Updated contents:\n' + updatedContent.trim());

  fs.unlinkSync(syncFilePath);
  console.log(`[SYNC DELETE] Deleted file: ${path.basename(syncFilePath)}`);
  console.log(`[SYNC VERIFY] File exists after delete? ${fs.existsSync(syncFilePath)}`);
}

async function runAsyncCRUD() {
  console.log('\n====================================================');
  console.log('PART 2: ASYNCHRONOUS FILE CRUD OPERATIONS');
  console.log('====================================================');

  try {
    await fsp.writeFile(asyncFilePath, 'Student: Priya Patel\nCourse: B.Tech CSE Sem 3\n', 'utf8');
    console.log(`[ASYNC CREATE] Created file: ${path.basename(asyncFilePath)}`);

    const initialContent = await fsp.readFile(asyncFilePath, 'utf8');
    console.log('[ASYNC READ] Initial file contents:\n' + initialContent.trim());

    await fsp.appendFile(asyncFilePath, 'Subject: Node.js File System\nGrade: A+\n', 'utf8');
    console.log('[ASYNC UPDATE] Appended new details to file.');

    const updatedContent = await fsp.readFile(asyncFilePath, 'utf8');
    console.log('[ASYNC READ AFTER UPDATE] Updated contents:\n' + updatedContent.trim());

    await fsp.unlink(asyncFilePath);
    console.log(`[ASYNC DELETE] Deleted file: ${path.basename(asyncFilePath)}`);

    try {
      await fsp.access(asyncFilePath);
      console.log('[ASYNC VERIFY] File still exists.');
    } catch {
      console.log('[ASYNC VERIFY] File exists after delete? false');
    }
  } catch (error) {
    console.error('[ASYNC ERROR]', error.message);
  }
}

async function main() {
  runSyncCRUD();
  await runAsyncCRUD();
  console.log('\nAll File System CRUD operations completed successfully.');
}

main();
