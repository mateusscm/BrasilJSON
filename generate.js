const fs = require("fs");
const centroid = require("@turf/centroid").default;

const raw = fs.readFileSync("./municipios.json", "utf-8");
const data = JSON.parse(raw);

const results = [];

for (const feature of data.features) {
  try {
    const city = feature.properties.cidade;
    const state = feature.properties.estado;

    if (!city || !state || !feature.geometry) continue;

    const center = centroid(feature);
    const [lon, lat] = center.geometry.coordinates;

    results.push({ city, state, lat, lon });
  } catch {
    // ignorar registros inválidos
  }
}

fs.writeFileSync("./doc.json", JSON.stringify(results, null, 2), "utf-8");

console.log(`Cidades geradas: ${results.length}`);
