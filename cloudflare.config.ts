import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "cf-workers-react-test",
		compatibilityDate: "2026-12-24",
		observability: {
			enabled: true,
			logs: {
				enabled: true,
				headSamplingRate: 1,
			},
			traces: {
				enabled: true,
				headSamplingRate: 0.1,
			},
		},
		assets: {
			notFoundHandling: "single-page-application",
		},
	},
});
