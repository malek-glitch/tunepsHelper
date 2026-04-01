const searchRequestBodyTemplate = {
    "listSort": [],
    "dataSearch": 
    [
        { "key": "bidNo", "value": null, "specificSearch": "upper_like" },
        { "key": "bidNmFr", "specificSearch": "upper_like" },
        { "key": "bidNmAr", "specificSearch": "upper_like" }, 
        { "key": "bizKindStrId", "specificSearch": "equals" }, 
        { "key": "bizKindStrId", "specificSearch": "equals" },
        { "key": "pbkStrId", "specificSearch": "equals" }, 
        { "key": "pbkStrId", "specificSearch": "equals" }, 
        { "key": "publicDt", "specificSearch": ">=" }, 
        { "key": "publicDt", "specificSearch": "<=" }, 
        { "key": "bdRecvEndDt", "specificSearch": ">=" }, 
        { "key": "bdRecvEndDt", "specificSearch": "<=" }, 
        { "key": "financialMethodStrId", "specificSearch": "=" }, 
        { "key": "executionPlaceStrId", "specificSearch": "=" }, 
        { "key": "procedureTypeStrId", "specificSearch": "=" }, 
        { "key": "procedureTypeStrId", "specificSearch": "=" }, 
        { "key": "onOffTypeStrId", "value": null, "specificSearch": "=" }, 
        { "key": "procedureTypeStrId", "specificSearch": "=" }, 
        { "key": "onOffTypeStrId", "value": null, "specificSearch": "=" }, 
        { "key": "bidInstNm", "value": null, "specificSearch": "equals" }, 
        { "key": "publicYn", "value": "Y", "specificSearch": "=" }
    ], 
        "listCol": [], "pagination": { "offSet": 0, "limit": 100 }, 
        "sort": { "nameCol": "publicDt", "direction": "desc nulls last" }
};


function setSearchParams(searchParams) {
    if (!searchParams) return searchRequestBodyTemplate;
    let searchRequestBody = JSON.parse(JSON.stringify(searchRequestBodyTemplate)); // to clone the template (prevent passing object by reference)


    if (searchParams.offerName) {
        searchRequestBody.dataSearch[1].value = searchParams.offerName;
    }

    if (searchParams.buyer && searchParams.buyer.length > 10) {
        searchRequestBody.dataSearch[18].value = searchParams.buyer;
    }
     if (searchParams.offerNumber) {
         searchRequestBody.dataSearch[0].value = searchParams.offerNumber;
     }

     if (searchParams.fundingSource) {
         searchRequestBody.dataSearch[11].value = searchParams.fundingSource;
     }

     if (searchParams.executionLocation) {
         searchRequestBody.dataSearch[12].value = searchParams.executionLocation;
     }

     if (searchParams.onlineAO) {
         searchRequestBody.dataSearch[15].value = searchParams.onlineAO;
         searchRequestBody.dataSearch[17].value = searchParams.onlineAO;
     }


    if (searchParams.dtPublicationBefore) searchRequestBody.dataSearch[7].value = searchParams.dtPublicationBefore;
    if (searchParams.dtPublicationAfter) searchRequestBody.dataSearch[8].value = searchParams.dtPublicationAfter;

    if (searchParams.dtReceiptBefore) searchRequestBody.dataSearch[9].value = searchParams.dtReceiptBefore;
    if (searchParams.dtReceiptAfter) searchRequestBody.dataSearch[10].value = searchParams.dtReceiptAfter;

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