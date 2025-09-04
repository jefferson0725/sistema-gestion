// Control de entidades
import { readData, writeData, FILES } from '../data.js';

export function list(entity) {
  return (req, res) => {
    const data = readData(FILES[entity]) || [];
    res.json(data);
  };
}

export function getOne(entity) {
  return (req, res) => {
    const id = req.params.id;
    const data = readData(FILES[entity]) || [];
    const item = data.find(x => x.id === id || x.codigo === id);
    if (!item) return res.status(404).json({ message: 'No encontrado' });
    res.json(item);
  };
}

export function create(entity) {
  return (req, res) => {
    const data = readData(FILES[entity]) || [];
    const item = req.body;
    if (!item.id && !item.codigo) item.id = Date.now().toString();
    data.push(item);
    writeData(FILES[entity], data);
    res.status(201).json(item);
  };
}

export function update(entity) {
  return (req, res) => {
    const id = req.params.id;
    const data = readData(FILES[entity]) || [];
    const idx = data.findIndex(x => x.id === id || x.codigo === id);
    if (idx === -1) return res.status(404).json({ message: 'No encontrado' });
    data[idx] = Object.assign({}, data[idx], req.body);
    writeData(FILES[entity], data);
    res.json(data[idx]);
  };
}

export function remove(entity) {
  return (req, res) => {
    const id = req.params.id;
    const data = readData(FILES[entity]) || [];
    const idx = data.findIndex(x => x.id === id || x.codigo === id);
    if (idx === -1) return res.status(404).json({ message: 'No encontrado' });
    const removed = data.splice(idx, 1)[0];
    writeData(FILES[entity], data);
    res.json(removed);
  };
}
