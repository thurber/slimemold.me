import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({ PUBLIC_LAST_UPDATED: { public: true, static: true } });
