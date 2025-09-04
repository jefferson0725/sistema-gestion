// leer/escribir en txt
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '..', 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);

export const FILES = {
  admin: path.join(DATA_DIR, 'admin.txt'),
  estudiantes: path.join(DATA_DIR, 'estudiantes.txt'),
  docentes: path.join(DATA_DIR, 'docentes.txt'),
  cursos: path.join(DATA_DIR, 'cursos.txt')
};

// Inicializar si no existen
for (const k of Object.keys(FILES)) {
  if (!fs.existsSync(FILES[k])) {
    const initial = k === 'admin' ? {user: 'admin', pass: 'admin'} : [];
    fs.writeFileSync(FILES[k], JSON.stringify(initial, null, 2), 'utf8');
  }
}

export function readData(filePath) {
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

export function writeData(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}
