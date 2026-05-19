const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function readRequestBody(request) {
	const contentType = request.headers.get('content-type') || '';

	if (contentType.includes('application/json')) {
		return request.json();
	}

	const formData = await request.formData();
	return Object.fromEntries(formData.entries());
}

async function subscribeWithButtondown(email, source, env) {
	const response = await fetch('https://api.buttondown.email/v1/subscribers', {
		method: 'POST',
		headers: {
			Authorization: `Token ${env.BUTTONDOWN_API_KEY}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			email,
			metadata: {
				source,
				site: 'astutus.ai',
			},
		}),
	});

	if (!response.ok && response.status !== 409) {
		throw new Error('Buttondown subscription failed');
	}
}

async function sendToWebhook(email, source, env) {
	const response = await fetch(env.NEWSLETTER_WEBHOOK_URL, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			email,
			source,
			site: 'astutus.ai',
			createdAt: new Date().toISOString(),
		}),
	});

	if (!response.ok) {
		throw new Error('Newsletter webhook failed');
	}
}

function json(body, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			'Content-Type': 'application/json',
		},
	});
}

export async function onRequestPost({ request, env }) {
	const body = await readRequestBody(request);
	const email = String(body.email || '').trim().toLowerCase();
	const source = String(body.source || 'unknown').trim().slice(0, 80);

	if (!emailPattern.test(email)) {
		return json({ ok: false, message: 'Enter a valid email address.' }, 400);
	}

	try {
		if (env.BUTTONDOWN_API_KEY) {
			await subscribeWithButtondown(email, source, env);
			return json({ ok: true, configured: true, provider: 'buttondown' });
		}

		if (env.NEWSLETTER_WEBHOOK_URL) {
			await sendToWebhook(email, source, env);
			return json({ ok: true, configured: true, provider: 'webhook' });
		}

		return json({
			ok: true,
			configured: false,
			message: 'Newsletter endpoint is live. Add BUTTONDOWN_API_KEY or NEWSLETTER_WEBHOOK_URL in Cloudflare to capture signups.',
		}, 202);
	} catch {
		return json({ ok: false, message: 'Newsletter signup failed. Please try again.' }, 502);
	}
}

export async function onRequestGet() {
	return json({
		ok: true,
		message: 'Astutus newsletter endpoint is ready for POST requests.',
	});
}
