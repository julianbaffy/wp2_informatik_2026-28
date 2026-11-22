import { Redis } from '@upstash/redis';
import { UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN } from '$app/env/private';

// Upstash REST-Client: funktioniert per HTTPS ohne dauerhafte Verbindung
// und passt damit gut zu Vercel Functions (keine Connection-Pool-Probleme).
export const redis = new Redis({
	url: UPSTASH_REDIS_REST_URL ?? '',
	token: UPSTASH_REDIS_REST_TOKEN ?? ''
});
