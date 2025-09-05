import express from "express";
import fetch from "node-fetch";

const app = express();

const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const REFRESH_TOKEN = process.env.REFRESH_TOKEN;
const SPREADSHEET_ID = process.env.SPREADSHEET_ID;
const SHEET_NAME = process.env.SHEET_NAME || "REGISTRO";

// Obtener access_token con refresh_token
async function getAccessToken() {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      refresh_token: REFRESH_TOKEN,
      grant_type: "refresh_token"
    }),
  });
  const data = await res.json();
  if (!data.access_token) {
    throw new Error("No se pudo obtener access_token: " + JSON.stringify(data));
  }
  return data.access_token;
}

// Endpoint para bajar el CSV
app.get("/getSheetAsCSV", async (req, res) => {
  try {
    const accessToken = await getAccessToken();
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${SHEET_NAME}?alt=csv`;

    const sheetRes = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!sheetRes.ok) {
      const errorText = await sheetRes.text();
      throw new Error(`Error Google Sheets: ${errorText}`);
    }

    const csvData = await sheetRes.text();
    res.header("Content-Type", "text/csv");
    res.send(csvData);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al obtener el CSV de Google Sheets");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Proxy escuchando en puerto ${PORT}`);
});
