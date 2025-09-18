import {promises as fs} from 'fs';
import path from 'path';

/**
 * Appends a record to a JSON file in the project's root directory.
 * If the file doesn't exist, it will be created.
 * @param fileName The name of the file (e.g., 'submissions.json').
 * @param record The data to append to the file.
 */
export async function appendToStore(fileName: string, record: Record<string, any>) {
  const filePath = path.join(process.cwd(), fileName);
  let records: any[] = [];

  try {
    const fileContent = await fs.readFile(filePath, 'utf-8');
    records = JSON.parse(fileContent);
  } catch (error: any) {
    // If the file doesn't exist (ENOENT), we can ignore the error
    // and proceed with an empty array.
    if (error.code !== 'ENOENT') {
      throw error;
    }
  }

  records.push(record);

  await fs.writeFile(filePath, JSON.stringify(records, null, 2));
}
