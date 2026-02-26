const headers = {
    "accept": "application/json, text/plain, */*", "content-type": "application/json", "sec-fetch-mode": "no-cors",
};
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


function setSearchParams(searchParams) {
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

export async function fetchConsultations(searchParams) {

    
    const headers = {
        "accept": "application/json, text/plain, */*", "content-type": "application/json", "sec-fetch-mode": "no-cors",
    };


    let consultationUrl = "https://www.tuneps.tn/api/portail/vSpShopMaster/data";
    let searchRequestBody = setSearchParams(searchParams);

    const result = await fetch(consultationUrl, {
        method: "POST", headers: headers, body: JSON.stringify(searchRequestBody)
    })
        .then(response => response.json())
        .then(data => {
            return data
        })
        .catch(err => {
            console.log("Error fetching consultations List: ", err)
            throw err;
        });

    return result.payload.data;
}

// this function fetch a consultation and its associate Data (items List, Files List & result)
export async function fetchConsultation(id, shopNo) {
    // Fetch the main consultation data
    const consultationDataUrl = `https://www.tuneps.tn/api/portail/vSpShopMaster/${id}`;
    const dataResponse = await fetch(consultationDataUrl, {
        method: "GET", headers: headers
    })
        .then(response => response.json())
        .then(data => {
            return data
        })
        .catch(err => console.log("Error fetching consultation informations: ", err));

    // Fetch the items List of the consultation
    const itemsDataUrl = `https://www.tuneps.tn/api/portail/consultation/data/shop/item?shopNo=${shopNo}&shopModeSeq=00`;
    const itemsResponse = await fetch(itemsDataUrl, { method: "GET" })
        .then(response => response.json())
        .then(data => {
            return data
        })
        .catch(err => console.log("Error fetching consultation items: ", err));

    // Fetch the file list of the consultation
    const filesUrl = `https://www.tuneps.tn/api/ged/spShopAttachFile/getByShopNo?shopNo=${shopNo}`;
    const filesResponse = await fetch(filesUrl, { method: "GET" })
        .then(response => response.json())
        .then(data => {
            return data
        })
        .catch(err => console.log("Error fetching consultation files: ", err));

    // Fetch the Result list of the consultation
    const resultUrl = `https://www.tuneps.tn/api/portail/shopResultats/openProgressSupCls/data?shopNo=${shopNo}&shopModSeq=00`;
    const resultResponse = await fetch(resultUrl, {
        method: "GET", headers: headers, credentials: "omit"
    })
        .then(response => response.json())
        .then(data => {
            return data
        })
        .catch(err => console.log("Error fetching consultation result: ", err));

    return { dataResponse, itemsResponse, filesResponse, resultResponse };
}