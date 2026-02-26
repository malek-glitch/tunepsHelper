import { json } from '@sveltejs/kit';
import { HEADERS, setSearchParams } from '../utils.js';

export async function POST({ request }) {

    const searchParams = await request.json();

    let searchRequestBody = setSearchParams(searchParams);
    
    try {
        const response = await fetch("https://www.tuneps.tn/api2/portail/vSpShopMaster/data", {
            "headers": HEADERS,
            "body": JSON.stringify(searchRequestBody),
            "method": "POST"
          });
    
    console.log(response);
    
    const data = await response.json();
    return json(data)

    } catch (e) {
        console.log("error fetching consultations: ", e);
    }
    
}