/*
  To simplify and reduce repeat code, the schema definitions in ./schema will be considered as a single source of truth
  about the validity of types.

  If a Object is matched using Zod, it will be considered as a valid member of that type.
  Please do not define types twice.
  There are separate definitions for Insert and Query.
*/

// Example model schema from the Drizzle docs
// https://orm.drizzle.team/docs/sql-schema-declaration

import {
  pgTableCreator
} from "drizzle-orm/pg-core";

/**
 * This is an example of how to use the multi-project schema feature of Drizzle ORM. Use the same
 * database instance for multiple projects.
 *
 * @see https://orm.drizzle.team/docs/goodies#multi-project-schema
 */
export const createTable = pgTableCreator(
  (name) =>
    `${process.env.DB_CONTAINER_NAME ?? "gattoncs-club-undefined"}_${name}`,
);