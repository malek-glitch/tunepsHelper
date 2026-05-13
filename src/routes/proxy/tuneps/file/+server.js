// Proxy endpoint for Tuneps file downloads and previews
export async function GET({ url, request }) {
	const noderef = url.searchParams.get('noderef');
	const fileName = url.searchParams.get('fileName');
	const filePath = url.searchParams.get('path');




	let tunepsUrl;
	if (noderef && fileName) {
		// Type 1: downloadFile endpoint
		tunepsUrl = `https://www.tuneps.tn/api2/ged-shop/document/downloadFile?noderef=${noderef}&fileName=${encodeURIComponent(fileName)}`;
	} else if (filePath && fileName) {
		// Type 2: downloadEdoc endpoint
		tunepsUrl = `https://www.tuneps.tn/api/ged/downloadEdoc?path=${encodeURIComponent(filePath)}&fileName=${encodeURIComponent(fileName)}`;
	} else {
		return new Response('Missing required parameters (noderef+fileName or path+fileName)', { status: 400 });
	}

	try {

		
		const response = await fetch(tunepsUrl, {
			method: 'GET',
			headers: {
				// 'Authorization': `Bearer ${token}`,
				'Accept': '*/*',
				'Referer': 'https://www.tuneps.tn/',
			}
		});

		console.log("responce --------------------------------");
		console.log(response);
		
		

		if (!response.ok) {
			const text = await response.text();
			console.error('Error fetching file from Tuneps:', response.status, text);
			return new Response(`Failed to fetch file: ${response.status}`, { status: response.status });
		}

		// Get content type from response or infer from filename
		const contentType = response.headers.get('Content-Type') || 
			(fileName?.endsWith('.pdf') ? 'application/pdf' : 
			 fileName?.endsWith('.jpg') || fileName?.endsWith('.jpeg') ? 'image/jpeg' :
			 fileName?.endsWith('.png') ? 'image/png' :
			 'application/octet-stream');

		// Forward the file stream and headers back to the browser
		return new Response(response.body, {
			headers: {
				'Content-Type': contentType,
				'Cache-Control': 'public, max-age=3600', // Cache for 1 hour
			}
		});
	} catch (error) {
		console.error('Error in file proxy:', error);
		return new Response(`Failed to fetch file: ${error.message}`, { status: 500 });
	}
}
