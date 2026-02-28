import { z } from 'zod';
import { insertUserSettingsSchema, insertMealLogSchema, insertGlucoseLogSchema, userSettings, mealLogs, glucoseLogs } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  settings: {
    get: {
      method: 'GET' as const,
      path: '/api/settings' as const,
      responses: {
        200: z.custom<typeof userSettings.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/settings' as const,
      input: insertUserSettingsSchema.partial(),
      responses: {
        200: z.custom<typeof userSettings.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  meals: {
    list: {
      method: 'GET' as const,
      path: '/api/meals' as const,
      responses: {
        200: z.array(z.custom<typeof mealLogs.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/meals' as const,
      input: insertMealLogSchema,
      responses: {
        201: z.custom<typeof mealLogs.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  glucose: {
    list: {
      method: 'GET' as const,
      path: '/api/glucose' as const,
      responses: {
        200: z.array(z.custom<typeof glucoseLogs.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/glucose' as const,
      input: insertGlucoseLogSchema,
      responses: {
        201: z.custom<typeof glucoseLogs.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  prediction: {
    get: {
      method: 'GET' as const,
      path: '/api/prediction' as const,
      responses: {
        200: z.object({
          currentGlucose: z.number(),
          predictedGlucoseIn4Hours: z.number(),
          activeInsulin: z.number(),
          activeCarbs: z.number(),
          warning: z.string().optional(),
        }),
      },
    },
  },
  weather: {
    get: {
      method: 'GET' as const,
      path: '/api/weather' as const,
      input: z.object({ lat: z.string().optional(), lon: z.string().optional() }).optional(),
      responses: {
        200: z.object({
          temperature: z.number(),
          condition: z.string(),
          location: z.string(),
          isSafe: z.boolean(),
          message: z.string(),
        }),
        400: errorSchemas.validation,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
