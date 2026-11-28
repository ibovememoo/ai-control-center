
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (request.method !== "POST") {
      return new Response("Yapay Zeka Kontrol Merkezi hazır.", {
        headers: cors
      });
    }

    try {
      const body = await request.json();

      const response = await fetch(
        "https://evren-llmapi.ssyz.org.tr/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-API-Key": env.EVREN_API_KEY
          },
          body: JSON.stringify({
            model: "auto",
            messages: body.messages
          })
        }
      );

      return new Response(await response.text(), {
        status: response.status,
        headers: {
          ...cors,
          "Content-Type": "application/json"
        }
      });
    } catch (error) {
      return new Response(
        JSON.stringify({ error: "Bağlantı hatası" }),
        {
          status: 500,
          headers: {
            ...cors,
            "Content-Type": "application/json"
          }
        }
      );
    }
  }
};
