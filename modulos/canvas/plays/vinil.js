/**
 * ============================================
 * 📡 VEX API - CANVAS / VINIL
 * ============================================
 *
 * 🔗 ENDPOINT:
 *   /api/canvas/vinil
 *
 * 🧠 DESCRIÇÃO:
 *   Gera um GIF de player de música, na horizontal ou na vertical,
 *   com a capa em um disco de vinil giratório, barra de progresso,
 *   equalizador animado e notas musicais ao fundo.
 *
 * ⚙️ PARÂMETROS:
 *   - query: string (obrigatório)
 *     Nome da música (padrão da rota: Música desconhecida)
 *
 *   - capa: string (opcional)
 *     URL http ou https da capa (padrão: capa padrão da API)
 *
 *   - autor: string (opcional)
 *     Nome do autor (padrão: Artista desconhecido)
 *
 *   - timestamp: string | number (opcional)
 *     Duração total, em m:ss ou segundos (padrão: 3:42)
 *
 *   - seconds: string | number (opcional)
 *     Posição da barra de progresso, em m:ss ou segundos (padrão: 0:00)
 *
 *   - formato: string (opcional)
 *     horizontal ou vertical (padrão: horizontal)
 *
 * 🔑 AUTENTICAÇÃO:
 *   - apikey: string (obrigatório)
 *     Chave de acesso da Vex API
 *
 * 📤 RESPOSTA:
 *   Tipo: GIF (ANIMADO)
 *   A API retorna diretamente o arquivo gerado (não há JSON).
 *
 * 💡 EXEMPLO DE USO:
 */

import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// recriando __dirname no ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function baixarGIF(url, destino) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            if (res.statusCode !== 200) {
                res.resume(); // descarta o corpo e libera a conexão
                return reject(new Error(`Status Code: ${res.statusCode}`));
            }

            const file = fs.createWriteStream(destino);
            res.pipe(file);

            file.on('finish', () => file.close(resolve));
            file.on('error', (err) => {
                fs.unlink(destino, () => reject(err));
            });
        }).on('error', reject);
    });
}

const apikey = 'SUA_APIKEY';

const params = {
    capa: '', // vazio = capa padrão
    query: 'Música desconhecida',
    autor: 'Artista desconhecido',
    timestamp: '3:42',
    seconds: '0:00',
    formato: 'horizontal' // ou 'vertical'
};

const queryString = Object.entries(params)
    .filter(([_, value]) => value !== '' && value !== undefined)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');

const url = `https://vexapi.com.br/api/canvas/vinil?apikey=${encodeURIComponent(apikey)}&${queryString}`;

const caminho = path.join(__dirname, 'vinil.gif');

(async () => {
    try {
        console.log('🔹 Gerando GIF do vinil...');
        await baixarGIF(url, caminho);
        console.log('✅ GIF salvo em:', caminho);
    } catch (err) {
        console.error('❌ Erro:', err.message);
    }
})();

/**
 * 🚀 OBSERVAÇÕES:
 *   - O GIF é retornado diretamente pela API
 *   - Não há estrutura JSON de resposta
 *   - Parâmetros opcionais possuem valores padrão
 *   - Limite de 200 requisições por dia
 *
 * 👨‍💻 CRIADO POR:
 *   Vex Tech Solutions
 *
 * 📅 ATUALIZADO EM:
 *   25/12/2026
 * ============================================
 */