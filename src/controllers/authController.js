// login
import { readData, FILES } from '../data.js';

// autenticacion
export function login(req, res) {
  const { user, pass } = req.body;
  const admin = readData(FILES.admin);
  if (admin && user === admin.user && pass === admin.pass) {
    return res.json({ ok: true, message: 'Login exitoso' });
  }
  res.status(401).json({ ok: false, message: 'Credenciales inválidas' });
}
