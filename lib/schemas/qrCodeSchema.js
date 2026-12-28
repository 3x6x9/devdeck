import { z } from "zod";
import QRCode from "qrcode";
import { INPUT_LIMITS } from "@/lib/constants";

export const QR_CODE_OPTIONS = {
	width: 320,
	margin: 2
};

export const qrCodeSchema = z
	.string()
	.min(1, { error: "Input is required." })
	.max(INPUT_LIMITS.QR_CODE, { error: `Maximum ${INPUT_LIMITS.QR_CODE} characters allowed.` })
	.superRefine((value, context) => {
		if (!value || value.length > INPUT_LIMITS.QR_CODE) return;

		try {
			QRCode.create(value, QR_CODE_OPTIONS);
		} catch (error) {
			if (error.message !== "The amount of data is too big to be stored in a QR Code") {
				throw error;
			}

			context.addIssue({
				code: "custom",
				message: "Input is too large to encode as a QR code."
			});
		}
	});
