import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = normalize(fileURLToPath(new URL('../build/', import.meta.url)));
const mime = {
	'.html': 'text/html; charset=utf-8',
	'.js': 'text/javascript',
	'.css': 'text/css',
	'.json': 'application/json',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.gif': 'image/gif',
	'.webp': 'image/webp',
	'.woff2': 'font/woff2',
	'.pdf': 'application/pdf'
};

const server = createServer(async (request, response) => {
	try {
		const url = new URL(request.url ?? '/', 'http://localhost');
		let pathname = decodeURIComponent(url.pathname);
		if (pathname.endsWith('/')) pathname += 'index.html';

		let file = join(root, normalize(pathname).replace(/^(\.\.[/\\])+/, ''));
		if (!extname(file)) file += '.html';

		const body = await readFile(file);
		response.setHeader('content-type', mime[extname(file)] ?? 'application/octet-stream');
		response.end(body);
	} catch {
		response.statusCode = 404;
		response.end('Not found');
	}
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const address = server.address();
const port = typeof address === 'object' && address ? address.port : 0;

async function launchBrowser() {
	try {
		return await chromium.launch();
	} catch {
		return await chromium.launch({ channel: 'chrome' });
	}
}

const browser = await launchBrowser();
await mkdir(join(root, 'cv'), { recursive: true });

for (const locale of ['es', 'en']) {
	for (const form of ['short', 'long']) {
		const path = `${locale === 'en' ? '/en' : ''}/cv/print/${form}`;
		const page = await browser.newPage();
		await page.goto(`http://127.0.0.1:${port}${path}`, { waitUntil: 'networkidle' });
		await page.evaluate(() => document.fonts.ready);
		await page.emulateMedia({ media: 'print' });
		await page.pdf({
			path: join(root, 'cv', `cv-${locale}-${form}.pdf`),
			format: 'Letter',
			printBackground: true,
			preferCSSPageSize: true,
			displayHeaderFooter: false
		});
		await page.close();
		console.log(`wrote build/cv/cv-${locale}-${form}.pdf`);
	}
}

await browser.close();
await new Promise((resolve) => server.close(resolve));
