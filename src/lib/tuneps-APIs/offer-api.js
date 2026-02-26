/*const headers = {
    "accept": "application/json, text/plain, *!/!*", "content-type": "application/json", "sec-fetch-mode": "no-cors",
};*/

const token = "eyJhbGciOiJIUzUxMiJ9.eyJ1c2VySW5mbyI6eyJ1bVVzZXJJZCI6MzA0NjksInVzZXJJZCI6IkcxMDAwMDAzMzgxMDAxIiwidXNlckNsIjoiZyIsIm1hc3RlckNkIjoiMTAwMDAwMzM4MSIsInN0YWZmTm0iOiJicmluaSBuYWltIiwicG9zaXRpb25ObSI6ImNoZWYgc2VydmljZSIsInN0YWZmRGVwdE5tIjoiZmluYW5jaWVyIiwibXRlbE5vIjoiMjI0NTM0MDEiLCJ0ZWxObyI6IjcxODgyMDAwIiwiZmF4Tm8iOiI3MTg4MTU1NSIsImVtYWlsIjoiYnJpbmluYWltNzhAZ21haWwuY29tIiwiZGVsRmwiOiJOIiwicmVnRHQiOjE3NDc0MDM3ODcyODcsIm1vZER0IjpudWxsLCJ0ZXN0RmwiOiJOIn0sImlkIjoiRzEwMDAwMDMzODEwMDEiLCJzdWIiOiJHMTAwMDAwMzM4MTAwMSIsImlhdCI6MTc1MzI5MDg1NCwiZXhwIjoxNzUzMzc3MjU0fQ.I6IIprhjGJusF6FUdErdFRDBtazk2lKPWg-VhFsk37kXFF7vGFc30-NIzNZ-6HIQKTv3h7WIRisnCdurjoCYZw";
const headers = {
    "accept": "application/json, text/plain, */*", "content-type": "application/json", "sec-fetch-mode": "no-cors",
    "authorization": `Bearer ${token}`
};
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

    let offerUrl = "https://www.tuneps.tn/api/portail/bid/master/data";
    let searchRequestBody = setSearchParams(searchParams);

    const result = await fetch(offerUrl, {
        method: "POST", headers: headers, body: JSON.stringify(searchRequestBody)
    })
        .then(response => response.json())
        .then(data => {
            return data
        })
        .catch(err => {
            console.log("Error fetching offers List: ", err)
            throw err;
        });

    return result.payload.data;
}

// this function fetch a consultation and its associate Data (items List, Files List & result)
export async function fetchOffer(id, bidNo) {
    
    // Fetch the main offer data
    // 'https://www.tuneps.tn/api/portail/bid/master/88122'
    const offerDataUrl = `https://www.tuneps.tn/api/portail/bid/master/${id}`;
    const dataResponse = await fetch(offerDataUrl, {
        method: "GET", headers: headers
    })
        .then(response => response.json())
        .then(data => {
            return data
        })
        .catch(err => console.log("Error fetching offer informations: ", err));
 /* response = {
            "code": "200",
            "payload": {
              "bdRecvEndDt": "2025-06-10 10:00:00.0",
              "biddingDocPriceCurr": "TND",
              "encCert": "MIID/jCCAuagAwIBAgzyKTZvHal7oDgkAtUm3eyrXhe1q",
              "generalYn": "N",
              "bdRecvStartDt": "2025-05-26 18:00:00.0",
              "bidNo": "20250501320",
              "pbkStrAr": "التزود بخدمات",
              "executionPlaceStrEn": "TUNIS",
              "procedureTypeStrEn": "Open Bidding",
              "guaranteeTypeStrFr": "Cautionnement",
              "realYnStrFr": "Avis réel",
              "financialMethodStrEn": "Budget",
              "biddingDocPrice": 0,
              "realYn": "Y",
              "bdOpenDt": "2025-06-10 11:00:00.0",
              "bidNmAr": "\nFourniture, installation et mise en fonctionnement",
              "onOffTypeStrEn": "On Line",
              "priceTypeStrFr": "Marché à prix unitaire",
              "bizKindStrEn": "Services",
              "internationalBidYnStrAr": "(دينار) وطني",
              "onOffType": "1",
              "instRegNo": "1000000162",
              "consorYn": "N",
              "regTypeStrFr": "Nouvel enregistrement",
              "procedureTypeStrFr": "Appel d'offres ouvert",
              "priceTypeStrEn": "Unit Price Contract",
              "internationalBidYnStrId": 2787,
              "financialMethodStrFr": "Budget ",
              "bdDepartEn": "s/d appro hcnt",
              "bidExpiredDays": "  120",
              "consorYnStrFr": "Non",
              "publicYnStrAr": "منشور",
              "planNmAr": "اقتناء و تركيب مكيفات هواء",
              "publicYn": "Y",
              "publicYnStrEn": "Post",
              "bizKindStrFr": "Services",
              "evalMethodStrAr": "الأقل عطاء",
              "executionPlace": "01",
              "bidInstNm": "Hôpital Charles Nicolle de Tunis",
              "bdRecvStartDtStr": "202505261800",
              "regTypeStrAr": "تسجيل جديد",
              "staffNm": "Lotfi  HEZZI ",
              "bdRecvAddrsEn": "hopitale charles nicolle tunis",
              "financingYn": "N",
              "regType": "1",
              "consorYnStrEn": "Not Permission",
              "internationalBidYn": "N",
              "realYnStrEn": "Real Bid",
              "examChmanIdStr": "khawla rhayem",
              "priceType": "02",
              "executionPlaceStrFr": "TUNIS",
              "bdOpenDtStr": "202506101100",
              "planModSeq": "04",
              "frameworkYn": "N",
              "bdDepartFr": "s/d appro hcnt",
              "evalMethodStrId": 2816,
              "bizKind": "501",
              "bidModSeq": "00",
              "guaranteeTypeStrId": 2815,
              "bidNmFr": "\nFourniture, installation et mise en fonctionnement",
              "regTypeStrId": 2741,
              "bdRecvAddrsFr": "hopitale charles nicolle tunis",
              "procedureTypeStrId": 2397,
              "financialMethodStrId": 2407,
              "internationalBidYnStrFr": "Appel d'offres national (part dinar)",
              "pbkStrEn": "Services",
              "onOffTypeStrId": 2746,
              "epBidMasterId": 88122,
              "bdDepartAr": "s/d appro hcnt",
              "bidNmEn": "\nFourniture, installation et mise en fonctionnement",
              "financialMethod": "07",
              "onOffTypeStrAr": "على الخط",
              "executionPlaceStrAr": "تونس",
              "procedureTypeStrAr": "طلب عروض مفتوح",
              "guaranteeTypeStrAr": "الضمان البنكي ",
              "financialMethodStrAr": "تمويل ذاتي",
              "pbkStrFr": "Fourniture de services",
              "evalMethodStrFr": "Moins disant",
              "publicYnStrFr": "Affiché",
              "bizKindStrAr": "خدمات",
              "bidPoCd": "111221997",
              "internationalBidYnStrEn": "Appel d'offres national (part dinar)",
              "bdRecvEndDtStr": "202506101000",
              "priceTypeStrId": 1951,
              "guaranteeType": "2",
              "bizKindStrId": "2881",
              "priceTypeStrAr": "صفقة بأسعار فردية",
              "regId": "G1000000162019",
              "publicDtStr": "202505261538",
              "executionPlaceStrId": 2789,
              "evalMethod": "1",
              "hasAnnonce": "N",
              "procedureType": "1",
              "refNo": "21/2025",
              "publicDt": "2025-05-26 15:38:29.971779",
              "planNmEn": "fourniture et installation des climatiseurs",
              "regTypeStrEn": "New Registation",
              "consorYnStrId": 2749,
              "bdRecvAddrsAr": "hopitale charles nicolle tunis",
              "procChmanIdStr": "khawla rhayem",
              "consorYnStrAr": "لا",
              "realYnStrId": 2745,
              "planNmFr": "fourniture et installation des climatiseurs",
              "realYnStrAr": "إعلان حقيقي",
              "examChmanId": "G1000000162004",
              "guaranteeTypeStrEn": "Guarantee_Deposit",
              "procChmanId": "G1000000162004",
              "planNo": "P20190400051",
              "bidInstCd": "1000000162",
              "pbkStrId": 2393,
              "onOffTypeStrFr": "En ligne",
              "evalMethodStrEn": "Less tender"
            }
          } */



    // Fetch the items List of the offer
    // https://www.tuneps.tn/api/portail/bid/classification/20250501320
    const itemsDataUrl = `https://www.tuneps.tn/api/portail/bid/classification/${bidNo}`;
    // this is the link to fetch the items details https://www.tuneps.tn/api/portail/vBidCls/lot?bidNo=20250501320 (not very important, to add later)
    const itemsResponse = await fetch(itemsDataUrl, { method: "GET" })
        .then(response => response.json())
        .then(data => {
            return data
        })
        .catch(err => console.log("Error fetching consultation items: ", err));
/* response = {
  "code": "200",
  "payload": [
    {
      "epBidTypCau": "1",
      "bidClsDtlDesc": "qte=1",
      "bidClsNm": "Climatiseur réversible  de puissance  9000 BTU ",
      "bidNo": "20250501320",
      "guaranteeAmount": 20,
      "epBidMulCls": "20,000 TND",
      "budgetAmtCurr": "TND",
      "budgetAmt": 1400,
      "guaranteeAmountCurr": "TND",
      "bidModSeq": "00",
      "bidCls": "1",
      "epBidClsId": 1236725,
      "epBidTypEval": "1"
    },
    {
      "epBidTypCau": "1",
      "bidClsDtlDesc": "QTE=24",
      "bidClsNm": "Climatiseur réversible  de puissance  12000 BTU",
      "bidNo": "20250501320",
      "guaranteeAmount": 500,
      "epBidMulCls": "500,000 TND",
      "budgetAmtCurr": "TND",
      "budgetAmt": 38400,
      "guaranteeAmountCurr": "TND",
      "bidModSeq": "00",
      "bidCls": "2",
      "epBidClsId": 1236726,
      "epBidTypEval": "1"
    }
]
}
 */



    // Fetch the file list of the offer
    // https://www.tuneps.tn/api/ged//vAttachFile/getByBidNo?bidNo=20250501320
    const filesUrl = `https://www.tuneps.tn/api/ged//vAttachFile/getByBidNo?bidNo=${bidNo}`;
    const filesResponse = await fetch(filesUrl, { method: "GET" })
        .then(response => response.json())
        .then(data => {
            return data
        })
        .catch(err => console.log("Error fetching consultation files: ", err));
/*         response = {
            "code": "200",
            "payload": [
              {
                "fileNm": "Clima 21 tuneps.rar",
                "seqNo": 1,
                "epBidAttachFileId": 142481,
                "bidAttNodeRef": "bb78ce1a-ef07-4d08-939e-0a3609b8266b;1.0",
                "cdNmAr": "إلخ",
                "bidModSeq": "00",
                "bidNo": "20250501320",
                "cdNmFr": "Autres documents",
                "docCd": "B07",
                "fileLoc": "/EDOCS/attach/bid/bid/2025/05/20250501320-00-B07-1_2025052624182587000.111",
                "cdNm": "Etc"
              }
            ]
          } */



     // Fetch the Result list of the offer



    const resultUrl = `https://www.tuneps.tn/api/acheteur/VEpBidOpenCls/lobpr?bidNo=${bidNo}&bidModSeq=00&bidCls=1`;
    const resultResponse = await fetch(resultUrl, {
        method: "POST", headers: headers, credentials: "omit"
    })
        .then(response => response.json())
        .then(data => {
            return data
        })
        .catch(err => console.log("Error fetching offer result: ", err));

/* response =
    {
  "code": "200",
  "payload": [
    {
      "cdNmStrEn": "Normal",
      "bizRegNo": "0045450S",
      "bizRegNm": "STE AYADI ET CIES",
      "ssgUnikey": "C202507151033360711D",
      "ineligibleCd": "00",
      "cdNmStrFr": "Retenu pour l evaluation",
      "bidNo": "20250700007",
      "bdRecvDtStr": "202507131426",
      "epBidOpenResultId": 658655,
      "taxUnikey": "T202507151033380986D",
      "ineligibleReason": " ",
      "cnssId": "12594337",
      "bdRecvDt": "2025-07-13 14:26:49.0",
      "taxId": "0045450S",
      "bidModSeq": "00",
      "cdNmStrAr": "مقبول",
      "rank": 1,
      "decAttachFileCnt": "/EDOCS/bid/dec/ATTACH/2025/07/15/20250700007-00-1_0045450S_202507131426697047.",
      "onlineRegYn": "Y",
      "bidCls": "1",
      "totalBidPriceDcExch": 124479.6
    }
  ]

}

fetch("https://www.tuneps.tn/api/acheteur/VEpBidOpenCls/lobpr?bidNo=20250700007&bidModSeq=00&bidCls=1", {
  "headers": {
    "accept": "application/json, text/plain, ",
    "accept-language": "fr-FR,fr;q=0.9,en-US;q=0.8,en;q=0.7,ar;q=0.6",
      "authorization": "Bearer eyJhbGciOiJIUzUxMiJ9.eyJ1c2VySW5mbyI6eyJ1bVVzZXJJZCI6MzA0NjksInVzZXJJZCI6IkcxMDAwMDAzMzgxMDAxIiwidXNlckNsIjoiZyIsIm1hc3RlckNkIjoiMTAwMDAwMzM4MSIsInN0YWZmTm0iOiJicmluaSBuYWltIiwicG9zaXRpb25ObSI6ImNoZWYgc2VydmljZSIsInN0YWZmRGVwdE5tIjoiZmluYW5jaWVyIiwibXRlbE5vIjoiMjI0NTM0MDEiLCJ0ZWxObyI6IjcxODgyMDAwIiwiZmF4Tm8iOiI3MTg4MTU1NSIsImVtYWlsIjoiYnJpbmluYWltNzhAZ21haWwuY29tIiwiZGVsRmwiOiJOIiwicmVnRHQiOjE3NDc0MDM3ODcyODcsIm1vZER0IjpudWxsLCJ0ZXN0RmwiOiJOIn0sImlkIjoiRzEwMDAwMDMzODEwMDEiLCJzdWIiOiJHMTAwMDAwMzM4MTAwMSIsImlhdCI6MTc1MzI5MDg1NCwiZXhwIjoxNzUzMzc3MjU0fQ.I6IIprhjGJusF6FUdErdFRDBtazk2lKPWg-VhFsk37kXFF7vGFc30-NIzNZ-6HIQKTv3h7WIRisnCdurjoCYZw",
      "content-type": "application/json",
      "sec-ch-ua": "\"Not)A;Brand\";v=\"8\", \"Chromium\";v=\"138\", \"Google Chrome\";v=\"138\"",
      "sec-ch-ua-mobile": "?0",
      "sec-ch-ua-platform": "\"macOS\"",
      "sec-fetch-dest": "empty",
      "sec-fetch-mode": "cors",
      "sec-fetch-site": "cross-site",
      "Referer": "http://localhost:5173/"
},
"body": null,
  "method": "POST"
});
*/

    return { dataResponse, itemsResponse, filesResponse, resultResponse };
}