const source = require("../../scripts/briefing.cjs");

exports.handler = async () => {
  const response = await source.handler();
  const data = JSON.parse(response.body);
  data.retrievedAt ||= new Date().toISOString();
  const healthy = data.weather.status === 'ok' && data.warnings.status === 'ok';
  if (healthy) response.headers["Netlify-CDN-Cache-Control"] = "public, s-maxage=180";
  return { ...response, body: JSON.stringify(data) };
};
