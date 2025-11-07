import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

const UserSchema = z.object({
  id: z.uuid(),
  email: z.email(),
  name: z.string().min(1).max(100),
  createdAt: z.date(),
});

const CreateUserSchema = z.object({
  email: z.email(),
  name: z.string().min(1).max(100).describe("User full name"),
});

const ErrorSchema = z.object({
  error: z.string(),
  code: z.string(),
  details: z.string().optional(),
});

const UserIdParamSchema = z.object({
  id: z.uuid().describe("The unique identifier of the user"),
});

export async function exampleRoutes(fastify: FastifyInstance) {
  const server = fastify.withTypeProvider<ZodTypeProvider>();

  // GET /api/users - List all users
  server.get(
    "/api/users",
    {
      schema: {
        tags: ["users"],
        summary: "List all users",
        description: "Retrieve a list of all users in the system",
        response: {
          200: {
            description: "Successful response with user list",
            content: {
              "application/json": {
                schema: z.array(UserSchema),
              },
            },
          },
          500: {
            description: "Internal server error",
            content: {
              "application/json": {
                schema: ErrorSchema,
              },
            },
          },
        },
        security: [{ bearerAuth: [] }],
      },
    },
    async (_request, _reply) => {
      // logic here
      return [];
    },
  );

  // POST /api/users - Create a new user
  server.post(
    "/api/users",
    {
      schema: {
        tags: ["users"],
        summary: "Create a new user",
        description: "Creates a new user with the provided information",
        body: CreateUserSchema,
        response: {
          201: {
            description: "User created successfully",
            content: {
              "application/json": {
                schema: UserSchema,
              },
            },
          },
        },
        security: [{ bearerAuth: [] }],
      },
    },
    async (request, reply) => {
      const { email, name } = request.body;
      return reply.status(201).send({
        id: crypto.randomUUID(),
        email,
        name,
        createdAt: new Date().toISOString(),
      });
    },
  );

  // GET /api/users/:id - Get user by ID
  server.get(
    "/api/users/:id",
    {
      schema: {
        tags: ["users"],
        summary: "Get user by ID",
        description: "Retrieve a specific user by their unique identifier",
        params: UserIdParamSchema,
        response: {
          404: {
            description: "User not found",
            content: {
              "application/json": {
                schema: ErrorSchema,
              },
            },
          },
        },
        security: [{ bearerAuth: [] }],
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      console.log("Fetching user with ID:", id);
      return reply.status(404).send({
        error: "User not found",
        code: "USER_NOT_FOUND",
      });
    },
  );

  // DELETE /api/users/:id - Delete user
  server.delete(
    "/api/users/:id",
    {
      schema: {
        tags: ["users"],
        summary: "Delete user",
        description: "Delete a user by their unique identifier",
        params: UserIdParamSchema,
        response: {
          204: {
            description: "User deleted successfully",
            type: "null",
          },
        },
        security: [{ bearerAuth: [] }],
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      console.log("Deleting user with ID:", id);
      return reply.status(204).send();
    },
  );

  server.get(
    "/",
    {
      schema: {
        tags: ["health"],
        summary: "Health check endpoint",
        description: "Returns OK if the server is running",
        response: {
          200: {
            description: "Server is healthy",
            type: "object",
            properties: {
              status: { type: "string", example: "ok" },
            },
          },
        },
      },
    },
    async () => {
      return { status: "ok" };
    },
  );
}
