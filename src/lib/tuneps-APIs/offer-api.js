const searchRequestBodyTemplate = {
    listSort: [],
    dataSearch: [],
    listCol: [],
    pagination: { offSet: 0, limit: 100 },
    sort: { nameCol: 'publicDt', direction: 'desc nulls last' }
};


function setSearchParams(searchParams) {
    if (!searchParams) return searchRequestBodyTemplate;
    const searchRequestBody = JSON.parse(JSON.stringify(searchRequestBodyTemplate));

    if (searchParams.offerNumber) {
        searchRequestBody.dataSearch.push({ key: 'bidNo', value: searchParams.offerNumber, specificSearch: 'upper_like' });
    }
    if (searchParams.offerName) {
        searchRequestBody.dataSearch.push({ key: 'bidNmFr', value: searchParams.offerName, specificSearch: 'upper_like' });
    }
    if (searchParams.buyer && searchParams.buyer.length > 2) {
        searchRequestBody.dataSearch.push({ key: 'bidInstNm', value: searchParams.buyer, specificSearch: 'upper_like' });
    }
    if (searchParams.fundingSource) {
        searchRequestBody.dataSearch.push({ key: 'financialMethodStrId', value: searchParams.fundingSource, specificSearch: '=' });
    }
    if (searchParams.executionLocation) {
        searchRequestBody.dataSearch.push({ key: 'executionPlaceStrId', value: searchParams.executionLocation, specificSearch: '=' });
    }
    if (searchParams.onlineAO) {
        searchRequestBody.dataSearch.push({ key: 'onOffTypeStrId', value: searchParams.onlineAO, specificSearch: '=' });
    }
    if (searchParams.dtPublicationBefore) {
        searchRequestBody.dataSearch.push({ key: 'publicDt', value: searchParams.dtPublicationBefore, specificSearch: '>=' });
    }
    if (searchParams.dtPublicationAfter) {
        searchRequestBody.dataSearch.push({ key: 'publicDt', value: searchParams.dtPublicationAfter, specificSearch: '<=' });
    }
    if (searchParams.dtReceiptBefore) {
        searchRequestBody.dataSearch.push({ key: 'bdRecvEndDt', value: searchParams.dtReceiptBefore, specificSearch: '>=' });
    }
    if (searchParams.dtReceiptAfter) {
        searchRequestBody.dataSearch.push({ key: 'bdRecvEndDt', value: searchParams.dtReceiptAfter, specificSearch: '<=' });
    }

    if (searchParams.paginationLimit)
        searchRequestBody.pagination.limit = searchParams.paginationLimit;

    return searchRequestBody;
}

export async function fetchOffers(searchParams) {
    let searchRequestBody = setSearchParams(searchParams);
    const result = await fetch('/proxy/tuneps/offer', {
        method: 'POST',
        headers: {
            'accept': 'application/json, text/plain, */*',
            'content-type': 'application/json'
        },
        body: JSON.stringify(searchRequestBody)
    }).then((response) => response.json())
        .catch((err) => {
            console.log('Error fetching offers List: ', err);
            throw err;
        });

    return result.payload.data;
}

// this function fetches an offer and its associated data (items, files, results)
export async function fetchOffer(id, bidNo) {
    return fetch(`/proxy/tuneps/offer/${id}/${bidNo}`)
        .then((response) => response.json())
        .catch((err) => {
            console.log('Error fetching offer details: ', err);
            throw err;
        });
}