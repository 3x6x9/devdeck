const SESSION_STORAGE_KEY = "devdeck-consent";
const SERVER_SNAPSHOT = "__server_consent_snapshot__";
const listeners = new Set();

export function getConsentSnapshot() {
	try {
		return sessionStorage.getItem(SESSION_STORAGE_KEY);
	} catch {
		return null;
	}
}

export function getServerConsentSnapshot() {
	return SERVER_SNAPSHOT;
}

export function parseConsent(snapshot) {
	try {
		const consent = snapshot ? JSON.parse(snapshot) : null;

		if (
			consent &&
			typeof consent === "object" &&
			typeof consent.analytics === "boolean"
		) {
			return { analytics: consent.analytics };
		}

		return null;
	} catch {
		return null;
	}
}

export function subscribeToConsent(listener) {
	listeners.add(listener);

	const handleStorage = (event) => {
		if (event.key === SESSION_STORAGE_KEY || event.key === null) {
			listener();
		}
	};

	window.addEventListener("storage", handleStorage);

	return () => {
		listeners.delete(listener);
		window.removeEventListener("storage", handleStorage);
	};
}

export function saveConsent(consent) {
	sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(consent));
	listeners.forEach((listener) => listener());
}