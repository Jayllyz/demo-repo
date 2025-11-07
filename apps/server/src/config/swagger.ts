import type { FastifyDynamicSwaggerOptions } from "@fastify/swagger";
import type { FastifySwaggerUiOptions } from "@fastify/swagger-ui";

export const swaggerConfig: FastifyDynamicSwaggerOptions = {
  openapi: {
    info: {
      title: "My Better T-App API",
      description: "API documentation for My Better T-App backend services",
      version: "1.0.0",
      contact: {
        name: "API Support",
        email: "support@example.com",
      },
      license: {
        name: "MIT",
        url: "https://opensource.org/licenses/MIT",
      },
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Development server",
      },
      {
        url: "{protocol}://{host}",
        description: "Dynamic server",
        variables: {
          protocol: {
            enum: ["http", "https"],
            default: "http",
          },
          host: {
            default: "localhost:3000",
          },
        },
      },
    ],
    tags: [
      { name: "health", description: "Health check endpoints" },
      { name: "users", description: "User management endpoints" },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your Bearer token",
        },
        cookieAuth: {
          type: "apiKey",
          in: "cookie",
          name: "auth_token",
          description: "Authentication cookie",
        },
      },
    },
    security: [],
  },
  hideUntagged: false,
};

export const swaggerUiConfig: FastifySwaggerUiOptions = {
  routePrefix: "/docs",
  uiConfig: {
    docExpansion: "list",
    deepLinking: true,
    displayRequestDuration: true,
    filter: true,
    showExtensions: true,
    showCommonExtensions: true,
    syntaxHighlight: {
      activate: true,
      theme: "monokai",
    },
  },
  staticCSP: true,
  transformSpecificationClone: true,
};
