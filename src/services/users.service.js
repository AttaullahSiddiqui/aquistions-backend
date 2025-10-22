import logger from '#config/logger.js';
import { db } from '#config/database.js';
import { users } from '#models/user.model.js';

export const getAllUsers = async () => {
  try {
    return await db
      .select({
        id: users.id,
        email: users.email,
        name: users.name,
        role: users.role,
        created_at: users.created_at,
        updated_at: users.updated_at,
      })
      .from(users);
  } catch (e) {
    logger.error('Error getting all users', e);
    throw e;
  }
};

export const getUser = async id => {
  try {
    const user = await db
      .select({
        id: users.id,
        email: users.email,
        name: users.name,
        role: users.role,
        created_at: users.created_at,
        updated_at: users.updated_at,
      })
      .from(users)
      .where(eq(users.id, id));

    return user[0] || null;
  } catch (e) {
    logger.error('Error getting user details', e);
    throw e;
  }
};

export const updateUser = async (id, data) => {
  try {
    const updatedUser = await db
      .update(users)
      .set({
        ...data,
        updated_at: new Date(),
      })
      .where(eq(users.id, id))
      .returning({
        id: users.id,
        email: users.email,
        name: users.name,
        role: users.role,
        updated_at: users.updated_at,
      });

    return updatedUser[0] || null;
  } catch (e) {
    logger.error('Error updating user', e);
    throw e;
  }
};

export const deleteUser = async id => {
  try {
    const deleted = await db
      .delete(users)
      .where(eq(users.id, id))
      .returning({ id: users.id });
    return deleted[0] || null;
  } catch (e) {
    logger.error('Error deleting user', e);
    throw e;
  }
};
