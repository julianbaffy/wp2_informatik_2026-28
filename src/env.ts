import { defineEnvVars } from '@sveltejs/kit/env';

// @migration-task Review dynamic environment variables. They accept missing values (`undefined`), add stricter validation where a value is required.
export const variables = defineEnvVars({
	ADMIN_PASSWORD_HASH: { schema: (input) => input },
	UPSTASH_REDIS_REST_URL: { schema: (input) => input },
	UPSTASH_REDIS_REST_TOKEN: { schema: (input) => input }
});
