// FF Name Style API — JavaScript example
const API = "https://ff-name-api.YOUR-SUBDOMAIN.workers.dev";

async function getStyles(name) {
  const res = await fetch(`${API}/api/name?name=${encodeURIComponent(name)}`);
  const data = await res.json();
  for (const [style, result] of Object.entries(data.styles)) {
    console.log(style.padEnd(12), result);
  }
}

getStyles("SAEID");
