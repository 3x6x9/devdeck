const WIFI_ESCAPE_CHARACTERS = /[\\;,:"]/g;

function escapeWifiValue(value) {
	return value.replace(WIFI_ESCAPE_CHARACTERS, "\\$&");
}

export function createWifiQrPayload({ ssid, password, security, hidden }) {
	const escapedSsid = escapeWifiValue(ssid);
	const networkName = /^[\da-f]+$/i.test(ssid)
		? `"${escapedSsid}"`
		: escapedSsid;

	if (security === "nopass") {
		return `WIFI:T:nopass;S:${networkName}${hidden ? ";H:true" : ""};;`;
	}

	return `WIFI:T:${security};S:${networkName};P:${escapeWifiValue(password)}${hidden ? ";H:true" : ""};;`;
}
