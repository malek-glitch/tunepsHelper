<script>
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import BidList from './components/BidList.svelte';

	const userId = $page.url.pathname.split('/')[2];
	console.log(userId);

	let token = $state(null);
	let data = $state(null);


	onMount(() => {
		
		fetch('https://www.tuneps.tn/api/gateway/authenticate', {
			headers: {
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
				Referer: 'https://www.tuneps.tn/auth/certificat',
			},
			body: `{\"userId\":"${userId}",\"userCl\":\"c\",\"masterCd\":\"0855770P\",\"staffNm\":\"IMED ALLAGUI\",\"positionNm\":\"\",\"staffDeptNm\":\"\",\"mtelNo\":\"\",\"telNo\":\"\",\"faxNo\":\"\",\"email\":\"\",\"delFl\":\"\",\"regDt\":\"2025-08-29T16:18:44.970Z\",\"modDt\":\"2025-08-29T16:18:44.970Z\",\"testFl\":\"N\",\"umLgLoginQVO\":{\"userId\":\"\",\"userCl\":\"\",\"masterCd\":\"\",\"supplierNm\":\"\",\"staffDeptNm\":\"\",\"staffNm\":\"\",\"seq\":\"\",\"testFl\":\"\",\"authCd\":\"\",\"authCdStr\":\"\",\"unicodeKey\":\"\"},\"userDN\":\"\",\"logNum\":\"\",\"clientIp\":\"\",\"slt\":\"\",\"sltk\":\"\",\"slts\":\"\",\"targetUrl\":\"\",\"version\":\"\",\"encData\":\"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\",\"secu\":\"ZXkrTzFua3JnbVdpaHJiKyt3WmltUT09JmNvbS5uZ3RlY2gudHVuZXBzLmtzaWduLlRva2VuU3VuTVNDQVBJJmNvbS5uZ3RlY2gudHVuZXBzLmtzaWduLlRva2VuU3VuTVNDQVBJJkM9VE4sIE89U1RFIERFTFRBIFBMVVMgTUVESUNBTCBTQ0lFTlRJRklRVUUsIE9VPVZBVFROLTA4NTU3NzBQLCBTVVJOQU1FPUFMTEFHVUksIEdJVkVOTkFNRT1JTUVELCBDTj1JTUVEIEFMTEFHVUksIFVJRD0zZjc2MmYwNjc1ODk1ZTg2MjdiY2ZlNWFiNzdmNjk4ZTkwNTA1OTBlZDc5NTE4Y2E3ODg3OTYxZTQ1MzBjZGU2LCBFTUFJTEFERFJFU1M9aW1lZGFsbGFndWk5MkBnbWFpbC5jb20mdHJ1ZQ==\",\"fail\":\"Y\",\"staffDepNm\":\"direction\",\"supplierNm\":\"Ste Delta Plus\",\"seq\":2}`,
			method: 'POST',
		})
			.then((response) => response.json())
			.then((data) => {
				token = data.payload.token;
				console.log(token);
			})
			.catch((err) => console.error('Error fetching token:', err));

		$effect(() => {
			if (token) {
				getBidList();
			}
		});
	});

	function getBidList() {
		fetch('https://www.tuneps.tn/api/fournisseur/vListeSoumissionEnvoyee/data', {
			headers: {
				accept: 'application/json, text/plain, */*',
				authorization: `Bearer ${token}`,
				'content-type': 'application/json',

				Referer: 'https://www.tuneps.tn/fournisseur/ListSoum',
			},
			body: '{"pagination":{"offSet":0,"limit":1000},"sort":{"nameCol":"sendDt","direction":"DESC"},"dataSearch":null}',
			method: 'POST',
		})
			.then((response) => response.json())
			.then((res) => (data = res));
	}
</script>

{#if data}
	<BidList response={data}></BidList>
{/if}
