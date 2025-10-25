const express = require('express');
const router = express.Router();
const { authenticateToken, authorize, isOwnerOrAdmin } = require('../middleware/auth');
const { validateRoleUpdate } = require('../middleware/validation');
const {
  getAllUsers,
  getUserById,
  updateUserRole,
  deactivateUser,
  activateUser,
  deleteUser
} = require('../controllers/userController');

// All routes require authentication
router.use(authenticateToken);

// Admin and Owner routes
router.get('/', isOwnerOrAdmin, getAllUsers);
router.get('/:id', isOwnerOrAdmin, getUserById);
router.patch('/:id/deactivate', isOwnerOrAdmin, deactivateUser);
router.patch('/:id/activate', isOwnerOrAdmin, activateUser);

// Owner only routes
router.put('/:id/role', authorize('owner'), validateRoleUpdate, updateUserRole);
router.delete('/:id', authorize('owner'), deleteUser);

module.exports = router;