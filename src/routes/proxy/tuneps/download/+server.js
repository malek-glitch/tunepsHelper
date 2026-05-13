// Example Server Route: /proxy/tuneps/download
export async function GET({ url }) {
    const shopNo = url.searchParams.get('shopNo');
    const bizRegNo = url.searchParams.get('bizRegNo');
    const supplierNm = url.searchParams.get('supplierNm');
    const fileName = `${supplierNm}_${shopNo}.zip`;

    const token = "eyJhbGciOiJIUzUxMiJ9.eyJ1c2VySW5mbyI6eyJ1bVVzZXJJZCI6MzI1OTEsInVzZXJJZCI6IkcxMDAwMDAyMzc0MDAyIiwidXNlckNsIjoiZyIsIm1hc3RlckNkIjoiMTAwMDAwMjM3NCIsInN0YWZmTm0iOiJhYmRlc3NhdHRhZSBlbGZhaGVtIiwicG9zaXRpb25ObSI6ImRpcmVjdGV1ciIsInN0YWZmRGVwdE5tIjoiYWNoYXQgIiwibXRlbE5vIjpudWxsLCJ0ZWxObyI6Ijc2NjY4NTYwIiwiZmF4Tm8iOm51bGwsImVtYWlsIjoiYWJkZXNzYXR0YXIuZWxmYWhlbUBybnMudG4iLCJkZWxGbCI6Ik4iLCJyZWdEdCI6MTc2NjIyOTY1MzkxNSwibW9kRHQiOm51bGwsInRlc3RGbCI6Ik4ifSwiaWQiOiJHMTAwMDAwMjM3NDAwMiIsInN1YiI6IkcxMDAwMDAyMzc0MDAyIiwiaWF0IjoxNzc4NDgzMjI0LCJleHAiOjE3Nzg1Njk2MjR9.RRvSGw8aBQ0x9awkyyUx-zEdJIM9LS4jcoTmXzqbX3XTDIPgSwPU9T7-NO0zK024u2DQFFsHsCDVVOgrDY0nXA"


    
    const resultFileUrl = `https://www.tuneps.tn/api2/ged-shop/document/downloadAppDecFiles?shopNo=${shopNo}&modSeq=00&bizRegNo=${bizRegNo}`;

    const response = await fetch(resultFileUrl, {
        "headers": {
          "accept": "application/json, text/plain, */*",
          "accept-language": "fr,en;q=0.9,ar;q=0.8",
          "authorization": `Bearer ${token}`,
          "sec-ch-ua": "\"Not:A-Brand\";v=\"99\", \"Google Chrome\";v=\"145\", \"Chromium\";v=\"145\"",
          "sec-ch-ua-mobile": "?0",
          "sec-ch-ua-platform": "\"macOS\"",
          "sec-fetch-dest": "empty",
          "sec-fetch-mode": "cors",
          "sec-fetch-site": "same-origin",
          
          "Referer": "https://www.tuneps.tn"
        },
        "body": null,
        "method": "GET"
      });

    

    console.log("response --------------------------------");
    console.log(response);

    // Forward the file stream and headers back to the browser
    return new Response(response.body, {
        headers: {
            'Content-Type': response.headers.get('Content-Type') || 'application/octet-stream',
            'Content-Disposition': `attachment; filename="${fileName}"`
        }
    });
}
