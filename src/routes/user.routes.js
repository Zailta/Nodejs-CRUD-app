const express = require('express');
const router = express.Router();
const UserController = require('../controllers/user.controller');
const asyncHandler = require('../utils/asyncHandler');
const validateUser = require('../middlewares/validateUser.middleware');

router.get('/', asyncHandler(UserController.getAllUsers));
router.get('/:id', asyncHandler(UserController.getUserById));
router.post('/', validateUser, asyncHandler(UserController.createUser));
router.put('/:id', validateUser, asyncHandler(UserController.updateUser));
router.delete('/:id', asyncHandler(UserController.deleteUser));

module.exports = router;