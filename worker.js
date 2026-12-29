// Cloudflare Worker. Используй этот же код отдельно для каждого бота.
// Secrets/Variables в Cloudflare:
// BOT_TOKEN (Secret), APP_URL (Variable), APP_KIND (Variable: love или newyear).
export default {
  async fetch(request, env) {
    if (request.method !== "POST") return new Response("Bot is running");
    const update = await request.json();

    if (update.inline_query) {
      const isNewYear = (env.APP_KIND || "love").toLowerCase() === "newyear";
      const text = isNewYear
        ? "Я приготовил для тебя маленькое новогоднее чудо. Внутри — всё самое тёплое, что я хочу тебе сказать. С Новым годом, моя любимая! ✨❤️"
        : "Я хочу напомнить тебе кое-что очень важное: ты — моё любимое чудо, и я бесконечно счастлив, что ты есть в моей жизни. ❤️";
      const results = [{
        type: "article",
        id: isNewYear ? "newyear-gift" : "love-gift",
        title: isNewYear ? "Новогоднее послание для тебя ✨" : "Маленькое признание для тебя ❤️",
        description: isNewYear ? "Там спрятано кое-что особенное" : "Открой моё маленькое признание",
        input_message_content: { message_text: text },
        reply_markup: {
          inline_keyboard: [[{ text: isNewYear ? "Открыть новогоднее чудо ✨" : "Открыть ❤️", url: env.APP_URL }]]
        }
      }];
      const api = `https://api.telegram.org/bot${env.BOT_TOKEN}/answerInlineQuery`;
      await fetch(api, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ inline_query_id: update.inline_query.id, results, cache_time: 0 })
      });
    }
    return new Response("OK");
  }
};
