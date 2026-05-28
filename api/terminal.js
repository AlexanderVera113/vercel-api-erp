import { createClient } from '@supabase/supabase-js';

// Se inicializa Supabase con las variables de entorno de Vercel
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);

export default async function handler(req, res) {
  // 1. Bloquear cualquier petición que no sea POST
  if (req.method !== 'POST') {
    return res.status(405).json({ result: '[ERROR] Método no permitido. Usa POST.' });
  }

  // 2. Validación de Seguridad (Bearer Token)
  const authHeader = req.headers.authorization;
  if (authHeader !== `Bearer ${process.env.CLI_SECRET_TOKEN}`) {
    return res.status(401).json({ result: '\x1b[31m[ACCESO DENEGADO]\x1b[0m Token táctico inválido o ausente.' });
  }

  // 3. Extracción del comando enviado por tu CLI local
  const { command, args } = req.body;

  try {
    let output = '';

    switch (command) {
      case 'sys':
        output = '\x1b[32m[ONLINE]\x1b[0m Enlace REST operativo sobre Vercel Serverless.\nConectado a Supabase Data Cluster.';
        break;

      case 'stock':
        if (!args || args.length === 0) {
          output = '\x1b[33m[WARN]\x1b[0m Requiere código. Uso: stock [CÓDIGO]';
          break;
        }
        const code = args[0].toUpperCase();
        const { data: asset } = await supabase.from('inv_assets').select('name, current_stock, unit').eq('asset_code', code).single();

        if (asset) {
          output = `[OK] Activo: ${asset.name} | Stock: ${asset.current_stock} ${asset.unit}`;
        } else {
          output = `\x1b[31m[FAIL]\x1b[0m El activo ${code} no existe.`;
        }
        break;

      default:
        output = `\x1b[31m[SYS]\x1b[0m Comando no reconocido por la API: "${command}"`;
    }

    // Devolver la respuesta plana a la consola
    res.status(200).json({ result: output });

  } catch (err) {
    res.status(500).json({ result: `\x1b[31m[CRITICAL ERROR]\x1b[0m ${err.message}` });
  }
}