import { defineConfig } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .env, .env.example, mennom-studyhub\.env, mennom-studyhub\.env.example. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
	worker: {
		name: "mennom-studyhub",
		compatibilityDate: "2026-12-29",
		assets: {
			notFoundHandling: "single-page-application",
		},
	},
});
