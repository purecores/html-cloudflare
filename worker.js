/* The site is static. This tiny entry point exists so the Worker is a script
   with assets rather than assets alone: Cloudflare only offers Git build
   triggers (Workers Builds) on a Worker that runs a script. Every request
   falls through to the asset server, so nothing about serving changes. */
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
