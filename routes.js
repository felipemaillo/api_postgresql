const { Router } = require('express');
const UserController = require('./controllers/UserController');

const routes = Router();

routes.get('/health', (req, res) => {
  return res.status(200).json({ message: 'Server on' });
});

routes.get('/users', UserController.listAllUsers); //listar usuários
routes.get('/users/:id', UserController.listUser); //exibir usuário
routes.post('/users', UserController.insertUser); //criar usuário
routes.put('/users/:id', UserController.updateUser); //atualizar usuário
routes.delete('/users/:id', UserController.deleteUser); //deletar usuário

module.exports = routes;
