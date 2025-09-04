// rutas entidades
import express from 'express';
import * as ctrl from '../controllers/entityController.js';

export function createEntityRouter(entity) {
  const router = express.Router();
  router.get('/', ctrl.list(entity));
  router.get('/:id', ctrl.getOne(entity));
  router.post('/', ctrl.create(entity));
  router.put('/:id', ctrl.update(entity));
  router.delete('/:id', ctrl.remove(entity));
  return router;
}
