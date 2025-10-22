import logger from '#config/logger.js';
import { signInSchema, signUpSchema } from '#validations/auth.validation.js';
import { formatValidationError } from '#utils/format.js';
import { authenticateUser, createUser } from '#services/auth.service.js';
import { jwtToken } from '#utils/jwt.js';
import { cookies } from '#utils/cookies.js';
import {
  deleteUser,
  getAllUsers,
  getUser,
  updateUser,
} from '#services/users.service.js';

export const fetchAllUsers = async (req, res, next) => {
  try {
    logger.info('Getting Users...');

    const allUsers = await getAllUsers();

    return res.status(200).json({
      message: 'Successfully retrieve all users',
      users: allUsers,
      count: allUsers.length,
    });
  } catch (e) {
    logger.error(e);
    next(e);
  }
};

export const fetchSingleUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    logger.info(`Getting user with id: ${id}`);

    const user = await getUser(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({
      message: 'Successfully retrieved user',
      user,
    });
  } catch (e) {
    logger.error(e);
    next(e);
  }
};

export const modifyUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    logger.info(`Updating user with id: ${id}`);

    const updatedUser = await updateUser(id, req.body);
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({
      message: 'User updated successfully',
      user: updatedUser,
    });
  } catch (e) {
    logger.error(e);
    next(e);
  }
};

export const removeUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    logger.info(`Deleting user with id: ${id}`);

    const deletedUser = await deleteUser(id);
    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({
      message: 'User deleted successfully',
      user: deletedUser,
    });
  } catch (e) {
    logger.error(e);
    next(e);
  }
};
