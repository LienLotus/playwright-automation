import fs from 'fs';
import path from 'path';

type User = { name: string; username: string; password: string; role?: string };

const dataPath = path.resolve(process.cwd(), 'data', 'test-data.json');

function loadJson<T>(): T {
    const raw = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(raw) as T;
}

export const testData = loadJson<{
    users: User[],
    performance?: { loginPageLoadThresholdMs?: number }
}>();

export function getUserByName(name: string) {
    return testData.users.find(u => u.name === name);
}
