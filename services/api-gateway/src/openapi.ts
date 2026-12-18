/**
 * OpenAPI paths for the contract prefixes the gateway exposes.
 * Implementation is proxy or contracts/mock stub, depending on env.
 */
export const contractOpenApiPaths: Record<string, unknown> = {
  "/auth/login": {
    post: {
      tags: ["Auth"],
      summary: "Authenticate and return a JWT (public)",
      security: [],
      responses: {
        "200": { description: "Credential accepted" },
        "401": { description: "Invalid credentials" },
      },
    },
  },
  "/auth/me": {
    get: {
      tags: ["Auth"],
      summary: "Return the current user",
      security: [{ bearerAuth: [] }],
      responses: {
        "200": { description: "Success" },
        "401": { description: "Unauthorized" },
      },
    },
  },
  "/auth/logout": {
    post: {
      tags: ["Auth"],
      summary: "End the current session",
      security: [{ bearerAuth: [] }],
      responses: {
        "204": { description: "Session ended" },
        "401": { description: "Unauthorized" },
      },
    },
  },
  "/auth/invitations": {
    post: {
      tags: ["Auth"],
      summary: "Invite a user (protected)",
      security: [{ bearerAuth: [] }],
      responses: {
        "201": { description: "Invitation created" },
        "400": { description: "Validation error" },
        "401": { description: "Unauthorized" },
      },
    },
  },
  "/auth/invitations/{token}": {
    get: {
      tags: ["Auth"],
      summary: "Validate a first-access link (public)",
      security: [],
      parameters: [
        {
          name: "token",
          in: "path",
          required: true,
          schema: { type: "string" },
        },
      ],
      responses: {
        "200": { description: "Valid invitation" },
        "404": { description: "Invalid token" },
      },
    },
    post: {
      tags: ["Auth"],
      summary: "Set password on first access (public)",
      security: [],
      parameters: [
        {
          name: "token",
          in: "path",
          required: true,
          schema: { type: "string" },
        },
      ],
      responses: {
        "204": { description: "Password set" },
        "400": { description: "Validation error" },
        "404": { description: "Invalid token" },
      },
    },
  },
  "/customers": {
    get: {
      tags: ["Registry"],
      summary: "List customers",
      security: [{ bearerAuth: [] }],
      responses: {
        "200": { description: "Success" },
        "401": { description: "Unauthorized" },
      },
    },
  },
  "/products": {
    get: {
      tags: ["Registry"],
      summary: "List products",
      security: [{ bearerAuth: [] }],
      responses: {
        "200": { description: "Success" },
        "401": { description: "Unauthorized" },
      },
    },
  },
  "/suppliers": {
    get: {
      tags: ["Registry"],
      summary: "List suppliers",
      security: [{ bearerAuth: [] }],
      responses: {
        "200": { description: "Success" },
        "401": { description: "Unauthorized" },
      },
    },
  },
  "/stocks": {
    get: {
      tags: ["Inventory"],
      summary: "List stock balances",
      security: [{ bearerAuth: [] }],
      responses: {
        "200": { description: "Success" },
        "401": { description: "Unauthorized" },
      },
    },
  },
  "/stock-movements": {
    post: {
      tags: ["Inventory"],
      summary: "Register a stock movement",
      security: [{ bearerAuth: [] }],
      responses: {
        "201": { description: "Movement created" },
        "400": { description: "Validation error" },
        "401": { description: "Unauthorized" },
        "409": { description: "Insufficient stock" },
      },
    },
  },
  "/orders": {
    get: {
      tags: ["Sales"],
      summary: "List orders",
      security: [{ bearerAuth: [] }],
      responses: {
        "200": { description: "Success" },
        "401": { description: "Unauthorized" },
      },
    },
  },
  "/receivables": {
    get: {
      tags: ["Finance"],
      summary: "List receivables",
      security: [{ bearerAuth: [] }],
      responses: {
        "200": { description: "Success" },
        "401": { description: "Unauthorized" },
      },
    },
  },
}
