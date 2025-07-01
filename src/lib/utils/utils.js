
// check if the consultation is stored in the localStorage
// and if it is, check if the shopNo matches the current URL
export function isUrlLocalStorageCompatible(id, shopNo) {
    const consultation = getFromLocalStorage('consultation');
    if (!consultation) 
        throw new Error('Consultation not found');

    if (consultation.dataResponse.payload.shopNo !== shopNo)
        throw new Error('Consultation not compatible with the current URL');

    return true;
}

export function getFromLocalStorage(key) {
    const item = window.localStorage.getItem(key);
    if (item) {
        return JSON.parse(item);
    }
    return null;
}