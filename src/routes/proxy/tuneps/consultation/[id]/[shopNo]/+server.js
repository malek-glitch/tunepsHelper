import { json } from '@sveltejs/kit';

export async function GET({ params }) {
  const { id, shopNo } = params;

  const headers = {
    accept: 'application/json, text/plain, */*',
    'accept-language': 'fr,en;q=0.9,ar;q=0.8',
    'sec-ch-ua': '"Google Chrome";v="143", "Chromium";v="143", "Not A(Brand";v="24"',
    'sec-ch-ua-mobile': '?0',
    'sec-ch-ua-platform': '"macOS"',
    'sec-fetch-dest': 'empty',
    'sec-fetch-mode': 'cors',
    'sec-fetch-site': 'same-origin',
    cookie: 'cookiesession1=678B287970E24E638488B6731C412690',
    Referer: `https://www.tuneps.tn/portail/consultations/consultationdetails/${id}/${shopNo}`
  };

  try {
    const [
      consultationInfoRes,
      consultationItemsRes,
      consultationFilesRes,
      consultationResultsRes
    ] = await Promise.all([
      fetch(`https://www.tuneps.tn/api2/portail/vSpShopMaster/${id}`, { headers }),
      fetch(`https://www.tuneps.tn/api2/portail/vShopCls/lotShop?shopNo=${shopNo}`, { headers }),
      fetch(`https://www.tuneps.tn/api2/ged/spShopAttachFile/getByShopNo?shopNo=${shopNo}`, { headers }),
      fetch(`https://www.tuneps.tn/api2/portail/shopResultats/openProgressSupCls/data?shopNo=${shopNo}&shopModSeq=00`, { headers })
    ])

    const [
      consultationInfo,
      consultationItems,
      consultationFiles,
      consultationResults
    ] = await Promise.all([
      consultationInfoRes.json(),
      consultationItemsRes.json(),
      consultationFilesRes.json(),
      consultationResultsRes.json()
    ]);

    return json({
      dataResponse: consultationInfo,
      itemsResponse: consultationItems,
      filesResponse: consultationFiles,
      resultsResponse: consultationResults
    });

  } catch (error) {
    console.error('Error fetching consultation data:', error);

    return json(
      { error: 'Failed to fetch consultation data' },
      { status: 500 }
    );
  }
}
