export async function GET({ url }) {
	const fileUrl = url.searchParams.get('url');
	const fileName = url.searchParams.get('fileName');
	const fullUrl = fileUrl + "&fileName=" + fileName;


	if (!fileUrl) {
		return new Response('Missing file URL', { status: 400 });
	}

	const res = await fetch(fullUrl);

	if (!res.ok) {
		return new Response('Failed to fetch PDF', { status: 500 });
	}

	return new Response(res.body, {
		status: 200,
		headers: {
			'Content-Type': 'application/pdf',
			'Content-Disposition': 'inline',
			'Access-Control-Allow-Origin': '*',
		},
	});
}