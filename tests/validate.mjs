import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const indexPath = path.join(rootDir, 'index.html');

const html = fs.readFileSync(indexPath, 'utf8');

console.log('1. Offline ve güvenlik hijyeni denetleniyor...');
assert.equal(/adguard/i.test(html), false, 'index.html AdGuard enjeksiyonu içermemelidir');
assert.equal(/contribution\.usercontent/i.test(html), false, 'index.html özel/geçici indirme URLsi içermemelidir');
assert.equal(/\bnew\s+Function\s*\(/i.test(html), false, 'index.html CSP açısından unsafe-eval (new Function) kullanmamalıdır');
assert.equal(/<script[^>]+src\s*=/i.test(html), false, 'index.html harici script src içermemelidir');
assert.equal(/<link[^>]+href\s*=\s*["']https?:\/\//i.test(html), false, 'index.html harici CSS/link bağımlılığı içermemelidir');

console.log('2. Inline <script> sözdizimi ve DOM ID tutarlılığı denetleniyor...');
const scriptMatches = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
assert.ok(scriptMatches.length >= 2, 'Beklenen inline script blokları bulunamadı');

for (let i = 0; i < scriptMatches.length; i++) {
    const code = scriptMatches[i][1];
    new vm.Script(code, { filename: `index.html#script-${i + 1}` });
}

const mainScript = scriptMatches[scriptMatches.length - 1][1];
const idAttrSet = new Set([...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]));
const staticGetByIdCalls = [...mainScript.matchAll(/document\.getElementById\(\s*['"]([A-Za-z0-9_-]+)['"]\s*\)/g)];

for (const match of staticGetByIdCalls) {
    const id = match[1];
    assert.ok(idAttrSet.has(id), `Eksik DOM element ID'si: "${id}"`);
}

console.log('3. Çekirdek yardımcı ve PKZIP fonksiyonları birim testlerinden geçiriliyor...');

function makeStubEl() {
    return {
        value: '',
        textContent: '',
        innerHTML: '',
        checked: true,
        disabled: false,
        style: {},
        classList: {
            add() {},
            remove() {},
            toggle() {}
        },
        addEventListener() {},
        setAttribute() {},
        getAttribute() { return null; }
    };
}

const sandbox = {
    console,
    Math,
    Date,
    Set,
    Map,
    Promise,
    Uint8Array,
    Uint32Array,
    DataView,
    TextEncoder,
    RegExp,
    Number,
    Array,
    JSON,
    URL: {
        createObjectURL: () => 'blob:mock',
        revokeObjectURL: () => {}
    },
    Blob: class MockBlob {
        constructor(parts, opts) {
            this.parts = parts;
            this.type = opts?.type || '';
            this.size = parts.reduce((acc, p) => acc + (p.byteLength ?? p.length ?? 0), 0);
        }
        async arrayBuffer() {
            const out = new Uint8Array(this.size);
            let offset = 0;
            for (const p of this.parts) {
                const view = p instanceof Uint8Array ? p : new Uint8Array(p);
                out.set(view, offset);
                offset += view.length;
            }
            return out.buffer;
        }
    },
    document: {
        documentElement: {
            setAttribute() {},
            removeAttribute() {},
            getAttribute() { return null; }
        },
        getElementById: () => makeStubEl(),
        createElement: () => ({
            ...makeStubEl(),
            getContext: () => ({})
        }),
        querySelectorAll: () => []
    },
    window: {
        addEventListener() {},
        matchMedia: () => ({ matches: false })
    },
    localStorage: {
        getItem: () => null,
        setItem: () => {}
    },
    setTimeout,
    clearTimeout
};

const context = vm.createContext(sandbox);
vm.runInContext(mainScript, context);

// escapeHtml testi
const escaped = context.escapeHtml(`<img src="x" onerror='alert(1)'> & "test"`);
assert.equal(escaped, '&lt;img src=&quot;x&quot; onerror=&#39;alert(1)&#39;&gt; &amp; &quot;test&quot;');

// parseIntSafe testi (0 değerinin -22'ye düşmediğini doğrula)
assert.equal(context.parseIntSafe('0', -22), 0);
assert.equal(context.parseIntSafe(0, -22), 0);
assert.equal(context.parseIntSafe('invalid', -22), -22);

// sanitizeFolderPath testi
assert.equal(context.sanitizeFolderPath('../9-A\\sub/../'), '9-A/sub');
assert.equal(context.sanitizeFolderPath('10-B:test*'), '10-B_test_');

// IEEE 802.3 CRC-32 standart test vektörü ("123456789" -> 0xCBF43926)
const crcInput = new TextEncoder().encode('123456789');
assert.equal(context.computeCrc32(crcInput), 0xCBF43926);

// buildZipArchive testi
const zipBlob = context.buildZipArchive([
    {
        path: '9-A/e-Okul_1045.jpg',
        data: new Uint8Array([0xFF, 0xD8, 0xFF, 0xD9]),
        timestamp: Date.UTC(2026, 0, 1, 12, 0, 0)
    }
]);

const zipBytes = new Uint8Array(await zipBlob.arrayBuffer());
const view = new DataView(zipBytes.buffer);
assert.equal(view.getUint32(0, true), 0x04034b50, 'PKZIP yerel dosya başlığı imzası (PK\\x03\\x04) hatalı');
assert.equal(view.getUint32(zipBytes.length - 22, true), 0x06054b50, 'PKZIP EOCD imzası (PK\\x05\\x06) hatalı');
assert.equal(view.getUint16(zipBytes.length - 12, true), 1, 'PKZIP girdi sayısı 1 olmalı');

console.log('Tüm doğrulama ve birim testleri başarıyla geçti.');
