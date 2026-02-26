// Example Server Route: /proxy/tuneps/download
export async function GET({ url }) {
    const shopNo = url.searchParams.get('shopNo');
    const bizRegNo = url.searchParams.get('bizRegNo');
    const supplierNm = url.searchParams.get('supplierNm');
    const fileName = `${supplierNm}_${shopNo}.zip`;
    const token = 'eyJhbGciOiJIUzUxMiJ9.eyJ1c2VySW5mbyI6eyJ1bVVzZXJJZCI6Nzk0NywidXNlcklkIjoiRzEwMDAwMDA1MjAwMDEiLCJ1c2VyQ2wiOiJnIiwibWFzdGVyQ2QiOiIxMDAwMDAwNTIwIiwic3RhZmZObSI6Ik1BSElSQSBGTkFZT1UiLCJwb3NpdGlvbk5tIjoiQU5BTFlTVEUgQ0VOVFJBTCIsInN0YWZmRGVwdE5tIjoiQ29tbXVuZSBkZSBNZXNzYWRpbmUiLCJtdGVsTm8iOiI5NzEyMzIxOSIsInRlbE5vIjoiNzMyODUzODgiLCJmYXhObyI6IjczMjg0NDYwIiwiZW1haWwiOiJtYWhpcmFmbmF5b3VAdG9wbmV0LnRuIiwiZGVsRmwiOiJOIiwicmVnRHQiOjE1NjI2NjM5MjM1NTUsIm1vZER0IjoxNzUwNzcxNTEzNjM1LCJ0ZXN0RmwiOiJOIn0sImlkIjoiRzEwMDAwMDA1MjAwMDEiLCJzdWIiOiJHMTAwMDAwMDUyMDAwMSIsImlhdCI6MTc3MTgzMzIwOSwiZXhwIjoxNzcxOTE5NjA5fQ.QszeV1EiUbI4u6KxrpCA6BMFCbNYeMqu4SS-wkWqCZjS3l4KZtKj5ll6gKRwwtMiB2V-Xl8bVWvr2EM5ovLrmQ'
    
    const tunepsUrl = `https://www.tuneps.tn/api2/ged-shop/document/downloadAppDecFiles?shopNo=${shopNo}&modSeq=00&bizRegNo=${bizRegNo}`;

    const response = await fetch(tunepsUrl, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json, text/plain, */*',
            'Referer': 'https://www.tuneps.tn/',
            'User-Agent': 'Mozilla/5.0...',
        }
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