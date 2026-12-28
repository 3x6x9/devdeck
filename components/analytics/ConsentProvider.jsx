"use client";

import {
	createContext,
	useCallback,
	useMemo,
	useState,
	useSyncExternalStore,
} from "react";
import {
	getConsentSnapshot,
	getServerConsentSnapshot,
	parseConsent,
	saveConsent,
	subscribeToConsent,
} from "@/lib/consent";

export const ConsentContext = createContext(null);

export default function ConsentProvider({ children }) {
	const snapshot = useSyncExternalStore(
		subscribeToConsent,
		getConsentSnapshot,
		getServerConsentSnapshot
	);
	const loaded = snapshot !== getServerConsentSnapshot();
	const consent = loaded ? parseConsent(snapshot) : null;
	const [error, setError] = useState(null);

	const updateConsent = useCallback((analytics) => {
		const value = { analytics };

		try {
			saveConsent(value);
			setError(null);
		} catch {
			setError("We couldn't save your choice. Check your browser storage settings and try again.");
		}
	}, []);

	const accept = useCallback(() => updateConsent(true), [updateConsent]);
	const reject = useCallback(() => updateConsent(false), [updateConsent]);

	const value = useMemo(
		() => ({
			loaded,
			consent,
			error,
			accept,
			reject,
		}),
		[loaded, consent, error, accept, reject]
	);

	return (
		<ConsentContext.Provider value={value}>
			{children}
		</ConsentContext.Provider>
	);
}