export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return new Response(JSON.stringify({ok:true, app:"Amouker Local Exam Manager", year:"2026-2027"}), {
        headers: {"content-type":"application/json; charset=utf-8"}
      });
    }
    if (!env.ASSETS) return new Response("Static assets binding ASSETS is missing.", {status:500});
    return env.ASSETS.fetch(request);
  }
};