// La URL pública de tu API Serverless en Vercel
const VERCEL_API_URL = 'https://vercel-api-erp.vercel.app/api/terminal'; 
const SECRET_TOKEN = 'StarkAdmin2026!'; // <-- Debe ser EXACTAMENTE el que pusiste en Vercel

const args = process.argv.slice(2);
const command = args[0]?.toLowerCase();
const commandArgs = args.slice(1);

if (!command) {
  console.log('\x1b[33m%s\x1b[0m', 'AERO-STARK // SECURE REST CLI');
  console.log('Uso: node stark.js [comando] [argumentos]');
  process.exit(0);
}

async function execute() {
  try {
    const response = await fetch(VERCEL_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SECRET_TOKEN}`
      },
      body: JSON.stringify({ command, args: commandArgs })
    });

    const data = await response.json();
    console.log(data.result);

  } catch (error) {
    console.log('\x1b[31m[OFFLINE]\x1b[0m Falla crítica al contactar el servidor táctico.');
  }
}

execute();