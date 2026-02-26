export const HEADERS =  {
    accept: 'application/json, text/plain, */*',
    'accept-language': 'fr-FR,fr;q=0.9,en-US;q=0.8,en;q=0.7,ar;q=0.6',
    'content-type': 'application/json',
    'sec-ch-ua': '"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"',
    'sec-ch-ua-mobile': '?0',
    'sec-ch-ua-platform': '"macOS"',
    'sec-fetch-dest': 'empty',
    'sec-fetch-mode': 'cors',
    'sec-fetch-site': 'same-origin',
    cookie: 'cookiesession1=678B2879A9A76557418F8E420B0D4E61',
    Referer: 'https://www.tuneps.tn/',
}



const searchRequestBodyTemplate = {
    listSort: [],
    dataSearch: [
        { key: "shopNo", value: null, specificSearch: "upper_like" },
        { key: "pbkStrId", specificSearch: "equals" },
        { key: "bidNmAr", specificSearch: "upper_like" },
        { key: "instNm", specificSearch: "equals" },
        { key: "bizKindStrId", specificSearch: "equals" },
        { key: "bizKindStrId", specificSearch: "equals" },
        { key: "pbkStrId", specificSearch: "equals" },
        { key: "pbkStrId", specificSearch: "equals"},
        { key: "publicDt", specificSearch: ">=" }, { key: "publicDt", specificSearch: "<=" },
        { key: "spRecvEndDt", specificSearch: ">=" },
        { key: "spRecvEndDt", specificSearch: "<=" },
        { key: "financialMethodStrId", specificSearch: "=" },
        { key: "shopNmFr", value: "", specificSearch: "upper_like" },
        { key: "procedureTypeStrId", specificSearch: "=" },
        { key: "procedureTypeStrId", specificSearch: "=" },
        { key: "onOffTypeStrId", specificSearch: "=" },
        { key: "procedureTypeStrId", specificSearch: "=" },
        { key: "onOffTypeStrId", specificSearch: "=" }, { key: "instNm", value: null }],
    listCol: [],
    pagination: { offSet: 0, limit: 100 + 50},
    sort: { nameCol: "publicDt", direction: "DESC" } //sort by public date
};


export function setSearchParams(searchParams) {
    // console.log("set search params", searchParams);
    
    if (!searchParams) return searchRequestBodyTemplate;
    let searchRequestBody = JSON.parse(JSON.stringify(searchRequestBodyTemplate)); // to clone the template (prevent passing object by reference)

    searchRequestBody.dataSearch[0].value = searchParams.consultationNumber && searchParams.consultationNumber.length > 0 ? searchParams.consultationNumber : null;

    if (searchParams.orderType && searchParams.orderDetail) {
        searchRequestBody.dataSearch[1].value = parseInt(searchParams.orderType, 10);
        searchRequestBody.dataSearch[6].value = parseInt(searchParams.orderType, 10);
        searchRequestBody.dataSearch[5].value = parseInt(searchParams.orderDetail,10);
    }
    if (searchParams.buyer && searchParams.buyer.length > 10) {
        searchRequestBody.dataSearch[3].value = searchParams.buyer;
        searchRequestBody.dataSearch[19].value = searchParams.buyer;
    }
    if (searchParams.consultationName && searchParams.consultationName.length > 2) {
        searchRequestBody.dataSearch[13].value = searchParams.consultationName;
    }
    if (searchParams.dtPublicationStart) searchRequestBody.dataSearch[8].value = searchParams.dtPublicationStart;
    if (searchParams.dtPublicationEnd) searchRequestBody.dataSearch[9].value = searchParams.dtPublicationEnd;

    if (searchParams.dtReceiptStart) searchRequestBody.dataSearch[10].value = searchParams.dtReceiptStart;
    if (searchParams.dtReceiptEnd) searchRequestBody.dataSearch[11].value = searchParams.dtReceiptEnd;

    if (searchParams.paginationLimit)
        searchRequestBody.pagination.limit = searchParams.paginationLimit + 50;

    return searchRequestBody;
}