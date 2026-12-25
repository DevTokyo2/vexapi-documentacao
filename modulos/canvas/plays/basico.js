/**
 * ============================================
 * 📡 VEX API - CANVAS / PLAYBASICO
 * ============================================
 *
 * 🔗 ENDPOINT:
 *   /api/canvas/playbasico
 *
 * 🧠 DESCRIÇÃO:
 *   Gera uma imagem PNG de um player de música moderno, com capa
 *   personalizada, nome da música, artista, barra de progresso
 *   e controles de reprodução.
 *
 * ⚙️ PARÂMETROS:
 *   - query: string (obrigatório)
 *     Nome da música (padrão: Música desconhecida)
 *
 *   - capa: string (opcional)
 *     URL http ou https da capa (padrão: capa padrão da API)
 *
 *   - autor: string (opcional)
 *     Nome do artista ou autor (padrão: Artista desconhecido)
 *
 *   - timestamp: string | number (opcional)
 *     Duração total, em m:ss, h:mm:ss ou segundos (padrão: 3:42)
 *
 *   - seconds: string | number (opcional)
 *     Tempo atual, em m:ss, h:mm:ss ou segundos (padrão: 0:00)
 *
 * 🔑 AUTENTICAÇÃO:
 *   - apikey: string (obrigatório)
 *     Chave pessoal de acesso da Vex API
 *
 * 📤 RESPOSTA:
 *   Tipo: PNG (IMAGEM)
 *   A API retorna diretamente o arquivo gerado (não há JSON).
 *
 * 💡 EXEMPLO DE USO:
 */

import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function baixarImagem(url, destino) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            if (res.statusCode !== 200) {
                res.resume(); 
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
    seconds: '0:00'
};

const queryString = Object.entries(params)
    .filter(([_, value]) => value !== '' && value !== undefined)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');

const url = `https://vexapi.com.br/api/canvas/playbasico?apikey=${encodeURIComponent(apikey)}&${queryString}`;

const caminho = path.join(__dirname, 'playbasico.png');

(async () => {
    try {
        console.log('🔹 Gerando player de música...');
        await baixarImagem(url, caminho);
        console.log('✅ Imagem salva em:', caminho);
    } catch (err) {
        console.error('❌ Erro:', err.message);
    }
})();

/**
 * 🚀 OBSERVAÇÕES:
 *   - A imagem PNG é retornada diretamente pela API
 *   - Não há estrutura JSON de resposta
 *   - Parâmetros opcionais possuem valores padrão
 *
 * 👨‍💻 CRIADO POR:
 *   Vex Tech Solutions
 *
 * 📅 ATUALIZADO EM:
 *   25/12/2026
 * ============================================
 */