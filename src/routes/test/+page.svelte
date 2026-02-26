<script>
	import { institutions } from '../../data/pubic-institutions.json';

	let buyerName = $state('');

	let shopNo = $state('');

	const filteredInstitutions = $derived(
		institutions.filter(
			(inst) =>
				inst.instNm.toLowerCase().includes(buyerName.toLowerCase()) ||
				inst.instNmAr.toLowerCase().includes(buyerName.toLowerCase()),
		),
	);

	let masterCd = $state('');
	let userId = $state('');
	let token = $state('');

	let authenticate = () => {
		console.log(userId, masterCd);
		
		fetch('https://www.tuneps.tn/api2/gateway/authenticate', {
			headers: {
				accept: 'application/json, text/plain, */*',
				'accept-language': 'fr-FR,fr;q=0.9,en-US;q=0.8,en;q=0.7,ar;q=0.6',
				'content-type': 'application/json',
				'sec-ch-ua-mobile': '?0',
				'sec-ch-ua-platform': '"Windows"',
				'sec-fetch-dest': 'empty',
				'sec-fetch-mode': 'cors',
				'sec-fetch-site': 'same-origin',
				Referer: 'https://www.tuneps.tn/auth/certificat',
			},
			body: `{\"userId\":"${userId}",\"userCl\":\"c\","masterCd":"${masterCd}",\"staffNm\":\"\",\"positionNm\":\"\",\"staffDeptNm\":\"\",\"mtelNo\":\"\",\"telNo\":\"\",\"faxNo\":\"\",\"email\":\"\",\"delFl\":\"\",\"regDt\":\"\",\"modDt\":\"\",\"testFl\":\"N\",\"umLgLoginQVO\":{\"userId\":\"\",\"userCl\":\"\",\"masterCd\":\"\",\"supplierNm\":\"\",\"staffDeptNm\":\"\",\"staffNm\":\"\",\"seq\":\"\",\"testFl\":\"\",\"authCd\":\"\",\"authCdStr\":\"\",\"unicodeKey\":\"\"},\"userDN\":\"\",\"logNum\":\"\",\"clientIp\":\"\",\"slt\":\"\",\"sltk\":\"\",\"slts\":\"\",\"targetUrl\":\"\",\"version\":\"\",\"encData\":\"MIIL9wYJKoZIhvcNAQcCoIIL6DCCC+QCAQExDzANBglghkgBZQMEAgEFADCCAVUGCSqGSIb3DQEHAaCCAUYEggFCQz1UTiwgTz1TVEUgREVMVEEgUExVUyBNRURJQ0FMIFNDSUVOVElGSVFVRSwgT1U9VkFUVE4tMDg1NTc3MFAsIFNVUk5BTUU9R0hBUklBTkksIEdJVkVOTkFNRT1NQUxFSywgU0VSSUFMTlVNQkVSPWNmYjJmM2E3ZTdkNTNlOWE4OTkwMWE2YzhlOWM2ODk0NDgwYWFkZTQxMjQ3OGVjODczMmUyMmMyNzI0Yjk3NDUsIENOPU1BTEVLIEdIQVJJQU5JLCBVSUQ9NmYxMjQwOThjZjdmZWVjNTVlOTFjMTE4NWI3YzZlZjAwZWE2OWU3YjkyODFhYTM2NTMyOGQ5MDQzZDQxZjY1YSwgRU1BSUxBRERSRVNTPW1hbGVrZ2hhcnlhbmkxOUBnbWFpbC5jb20kMjUvMDEvMjAyNiAwNzoyOaCCB2swggdnMIIFT6ADAgECAhQs98A2JWX+CmOGjbznUMvcYBPEZzANBgkqhkiG9w0BAQsFADBkMRwwGgYDVQQDDBNUblRydXN0IENBIC0gUVNpZ24xMTcwNQYDVQQKDC5BR0VOQ0UgTkFUSU9OQUxFIERFIENFUlRJRklDQVRJT04gRUxFQ1RST05JUVVFMQswCQYDVQQGEwJUTjAeFw0yNjAxMTUxMDQ3MTJaFw0yODAxMTUxMDQ3MTFaMIIBVzEoMCYGCSqGSIb3DQEJARYZbWFsZWtnaGFyeWFuaTE5QGdtYWlsLmNvbTFQME4GCgmSJomT8ixkAQEMQDZmMTI0MDk4Y2Y3ZmVlYzU1ZTkxYzExODViN2M2ZWYwMGVhNjllN2I5MjgxYWEzNjUzMjhkOTA0M2Q0MWY2NWExFzAVBgNVBAMMDk1BTEVLIEdIQVJJQU5JMUkwRwYDVQQFE0BjZmIyZjNhN2U3ZDUzZTlhODk5MDFhNmM4ZTljNjg5NDQ4MGFhZGU0MTI0NzhlYzg3MzJlMjJjMjcyNGI5NzQ1MQ4wDAYDVQQqDAVNQUxFSzERMA8GA1UEBAwIR0hBUklBTkkxFzAVBgNVBAsMDlZBVFROLTA4NTU3NzBQMSwwKgYDVQQKDCNTVEUgREVMVEEgUExVUyBNRURJQ0FMIFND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\",\"secu\":\"aEkvTFBxclJZUXIyS0UrRmZSYXhwdz09JmNvbS5uZ3RlY2gudHVuZXBzLmtzaWduLlRva2VuU3VuTVNDQVBJJmNvbS5uZ3RlY2gudHVuZXBzLmtzaWduLlRva2VuU3VuTVNDQVBJJkM9VE4sIE89U1RFIERFTFRBIFBMVVMgTUVESUNBTCBTQ0lFTlRJRklRVUUsIE9VPVZBVFROLTA4NTU3NzBQLCBTVVJOQU1FPUdIQVJJQU5JLCBHSVZFTk5BTUU9TUFMRUssIFNFUklBTE5VTUJFUj1jZmIyZjNhN2U3ZDUzZTlhODk5MDFhNmM4ZTljNjg5NDQ4MGFhZGU0MTI0NzhlYzg3MzJlMjJjMjcyNGI5NzQ1LCBDTj1NQUxFSyBHSEFSSUFOSSwgVUlEPTZmMTI0MDk4Y2Y3ZmVlYzU1ZTkxYzExODViN2M2ZWYwMGVhNjllN2I5MjgxYWEzNjUzMjhkOTA0M2Q0MWY2NWEsIEVNQUlMQUREUkVTUz1tYWxla2doYXJ5YW5pMTlAZ21haWwuY29tJnRydWU=\",\"fail\":\"Y\",\"staffDepNm\":\"direction\",\"supplierNm\":\"S\",\"seq\":0}`,
			method: 'POST',
		})
		.then(res => res.json())
		.then(data => {
			console.log(data);
			token = data.payload.token;
			window.localStorage.setItem('token', token);
		})
		.catch(err => {
			console.error(err);
		});
	};
</script>

<div class="relative space-y-1 p-4">
	<div class="border-b border-gray-200 pb-4">
		<input class="border border-gray-300 rounded-md px-3 py-2" placeholder="userId" type="text" name="userId" id="" bind:value={userId} />
		<input class="border border-gray-300 rounded-md px-3 py-2" placeholder="masterCd" type="text" name="masterCd" id="" bind:value={masterCd} />
		
	</div>
	<button onclick={authenticate()} class="mt-10 inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:outline-none">test</button>

</div>
