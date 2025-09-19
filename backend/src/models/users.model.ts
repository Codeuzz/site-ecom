import { database } from "../config/database.ts";
import logger from "../utils/logger.ts";
import { users } from "../schemas/users.ts";
import { eq } from "drizzle-orm";
import { NewUser, User } from "../entities/User.ts";

export const usersModel = {
  getAll: () => {
    try {
      return database
        .select({
          id: users.id,
          firstname: users.firstname,
          lastname: users.lastname,
        })
        .from(users);
    } catch (err: any) {
      logger.error(`Error getting users: ${err.message}`);
      throw new Error("Could not fetch users");
    }
  },
  get: async (id: string) => {
    try {
      return await database.query.users.findFirst({
        where: eq(users.id, id),
        columns: {
          id: true,
          firstname: true,
          lastname: true,
          email: true,
          isAdmin: true,
        },
      });
    } catch (err: any) {
      logger.error(`Error getting user: ${err.message}`);
      throw new Error("Could not fetch user");
    }
  },

  findByCredentials: async (email: string) => {
    try {
      return await database.query.users.findFirst({
        where: eq(users.email, email),
        columns: {
          id: true,
          firstname: true,
          lastname: true,
          email: true,
          password: true,
        },
      });
    } catch (err: any) {
      logger.error(`Error getting user: ${err.message}`);
      throw new Error("Could not fetch user");
    }
  },

  create: (user: NewUser) => {
    try {
      return database.insert(users).values(user).returning({
        id: users.id,
      });
    } catch (err: any) {
      logger.error(`Error creating user ${err.message}`);
      throw new Error("Could not create user");
    }
  },

  delete: (id: string) => {
    try {
      return database.delete(users).where(eq(users.id, id)).returning({
        id: users.id,
      });
    } catch (err: any) {
      logger.error(`Error deleting user ${err.message}`);
      throw new Error("Could not delete user");
    }
  },

  update: (
    id: string,
    data: {
      firstname?: string;
      lastname?: string;
      email?: string;
      password?: string;
    }
  ) => {
    try {
      const fieldsToUpdate = Object.fromEntries(
        Object.entries(data).filter(([_, v]) => v !== undefined)
      );

      return database
        .update(users)
        .set(fieldsToUpdate)
        .where(eq(users.id, id))
        .returning({ id: users.id });
    } catch (err: any) {
      logger.error(`Error updating user ${err.message}`);
      throw new Error("Could not update user");
    }
  },
};
