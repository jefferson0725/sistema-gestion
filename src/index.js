import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import path from 'path';
import {fileURLToPath} from 'url';
import authRouter from './routes/authRoutes.js';
import { createEntityRouter } from './routes/entityRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api', authRouter);
app.use('/api/estudiantes', createEntityRouter('estudiantes'));
app.use('/api/docentes', createEntityRouter('docentes'));
app.use('/api/cursos', createEntityRouter('cursos'));

app.use('/', express.static(path.join(__dirname, '..', 'public')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en: http://localhost:${PORT}`));
