import { json } from '@sveltejs/kit';
import { HEADERS, setSearchParams } from '../utils.js';

export async function POST({ request }) {

    const searchParams = await request.json();

    let searchRequestBody = setSearchParams(searchParams);
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

    try {
        const response = await fetch("https://www.tuneps.tn/api2/portail/vSpShopMaster/data", {
            "headers": HEADERS,
            "body": JSON.stringify(searchRequestBody),
            "method": "POST"
          });

          

    if (!response.ok) {
      const text = await response.text();
      return json({ error: text || 'Failed to fetch consultations' }, { status: response.status });
    }

    const data = await response.json();
    return json(data)

    } catch (e) {
        console.log("error fetching consultations: ", e);
        return json({ error: 'Failed to fetch consultations' }, { status: 500 });
    }
    
}