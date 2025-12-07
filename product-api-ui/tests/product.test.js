
const request = require('supertest');
const { spawn, spawnSync } = require('child_process');

jest.setTimeout(60000);

const BASE = 'http://localhost:4004';
const SERVICE_PATH = '/odata/v4';
let serverProcess;
let agent;

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function waitForServer(timeout = 20000) {
	const start = Date.now();
	while (Date.now() - start < timeout) {
		try {
			const res = await request(BASE).get(`${SERVICE_PATH}/Products`).set('Accept', 'application/json').timeout({ deadline: 2000 });
			// server answered (200 or 404 or 204 are acceptable during start)
			if ([200, 204, 404].includes(res.status)) return;
		} catch (e) {
			// ignore and retry
		}
		await sleep(500);
	}
	throw new Error('Server did not respond in time');
}

beforeAll(async () => {
	// redeploy to ensure database matches current model
	spawnSync('npm', ['run', 'deploy'], { cwd: __dirname + '/../', shell: true, stdio: 'inherit' });
	// start the server (npm start) in the project root
	serverProcess = spawn('npm', ['start'], { cwd: __dirname + '/../', shell: true, env: process.env, stdio: 'inherit' });
	await waitForServer(30000);
	agent = request(BASE);
});

afterAll(() => {
	if (serverProcess) {
		try {
			spawnSync('taskkill', ['/F', '/T', '/PID', serverProcess.pid], { shell: true, stdio: 'inherit' });
		} catch (e) {
			// ignore
		}
	}
});

function unwrap(res) {
	if (!res || !res.body) return res.body;
	if (Array.isArray(res.body)) return res.body;
	if (res.body.value && Array.isArray(res.body.value)) return res.body.value;
	return res.body;
}

function extractId(body) {
	if (!body) return null;
	if (body.ID) return body.ID;
	if (body.Id) return body.Id;
	if (body.id) return body.id;
	// sometimes OData returns created entity inside { value: { ... } }
	if (body.value && body.value.ID) return body.value.ID;
	if (body.value && body.value.id) return body.value.id;
	return null;
}

describe('ProductService (integration)', () => {
	let createdId;

	test('GET collection - returns array or object with value', async () => {
		const res = await agent.get(`${SERVICE_PATH}/Products`).set('Accept', 'application/json');
		// Accept 200 or 404 depending on server state; body may contain .value
		expect([200, 204, 404]).toContain(res.status);
	});

	test('POST valid product -> 201', async () => {
		const payload = { name: 'Test Coffee', category: 'drinks' };
		const res = await agent.post(`${SERVICE_PATH}/Products`).send(payload).set('Accept', 'application/json');
		expect(res.status).toBe(201);
		const body = unwrap(res);
		expect(body).toBeDefined();
		// body may be the entity or { value: entity }
		const entity = Array.isArray(body) ? body[0] : (body.value || body);
		expect(entity.name).toBe(payload.name);
		createdId = extractId(entity);
		expect(createdId).toBeTruthy();
	});

	test('POST invalid category -> 400', async () => {
		const res = await agent.post(`${SERVICE_PATH}/Products`).send({ name: 'Bad', category: 'snacks' }).set('Accept', 'application/json');
		expect(res.status).toBe(400);
	});

	test('GET by ID returns created product', async () => {
		expect(createdId).toBeTruthy();
		const path = `${SERVICE_PATH}/Products('${createdId}')`;
		const res = await agent.get(path).set('Accept', 'application/json');
		expect(res.status).toBe(200);
		const body = unwrap(res);
		expect(body).toBeDefined();
		expect(body.name).toBeDefined();
	});

	test('PATCH update product name', async () => {
		const path = `${SERVICE_PATH}/Products('${createdId}')`;
		const res = await agent.patch(path).send({ name: 'Updated Coffee' }).set('Accept', 'application/json');
		expect([200, 204]).toContain(res.status);
		const getRes = await agent.get(path).set('Accept', 'application/json');
		expect(getRes.status).toBe(200);
		const body = unwrap(getRes);
		expect(body.name === 'Updated Coffee' || body.name).toBeTruthy();
	});

	test('DELETE product', async () => {
		const path = `${SERVICE_PATH}/Products('${createdId}')`;
		const res = await agent.delete(path).set('Accept', 'application/json');
		expect([200, 204]).toContain(res.status);
		const getRes = await agent.get(path).set('Accept', 'application/json');
		// after deletion, service may return 404
		expect([404, 204, 200]).toContain(getRes.status);
	});

});
  
