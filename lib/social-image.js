import { ImageResponse } from "next/og";

export const SOCIAL_IMAGE_SIZE = {
	width: 1200,
	height: 630
};

export function createSocialImage() {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					padding: "64px 72px",
					color: "#fafafa",
					background: "linear-gradient(135deg, #09090b 0%, #18181b 100%)",
					fontFamily: "Arial, sans-serif",
					position: "relative",
					overflow: "hidden"
				}}
			>
				<div
					style={{
						position: "absolute",
						right: "-110px",
						top: "-190px",
						width: "520px",
						height: "520px",
						borderRadius: "50%",
						border: "1px solid #3f3f46",
						display: "flex"
					}}
				/>
				<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
					<div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
						<div
							style={{
								width: "52px",
								height: "52px",
								borderRadius: "14px",
								background: "#f59e0b",
								color: "#18181b",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								fontSize: "27px",
								fontWeight: 700
							}}
						>
							{"{ }"}
						</div>
						<span style={{ fontSize: "29px", fontWeight: 700, letterSpacing: "-1px" }}>
							DevDeck
						</span>
					</div>
					<div
						style={{
							border: "1px solid #3f3f46",
							borderRadius: "999px",
							padding: "12px 18px",
							color: "#d4d4d8",
							fontSize: "15px",
							letterSpacing: "1.5px"
						}}
					>
						FREE · BROWSER-BASED
					</div>
				</div>

				<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
					<div style={{ display: "flex", flexDirection: "column", maxWidth: "680px" }}>
						<div style={{ fontSize: "65px", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-3px" }}>
							Developer tools,
						</div>
						<div style={{ fontSize: "65px", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-3px", color: "#fbbf24" }}>
							without the detours.
						</div>
						<div style={{ marginTop: "24px", color: "#a1a1aa", fontSize: "22px" }}>
							Handy tools for your everyday dev workflow.
						</div>
					</div>

					<div style={{ display: "flex", flexDirection: "column", gap: "14px", marginRight: "12px" }}>
						{[
							{ label: "JSON", symbol: "{ }", color: "#fb7185" },
							{ label: "ENCODE", symbol: "↗", color: "#a78bfa" },
							{ label: "REGEX", symbol: ".*", color: "#fbbf24" }
						].map(({ label, symbol, color }) => (
							<div
								key={label}
								style={{
									width: "178px",
									height: "74px",
									display: "flex",
									alignItems: "center",
									gap: "16px",
									padding: "0 18px",
									borderRadius: "16px",
									border: "1px solid #3f3f46",
									background: "#18181b"
								}}
							>
								<span style={{ color, fontSize: "24px", fontWeight: 700 }}>{symbol}</span>
								<span style={{ color: "#d4d4d8", fontSize: "14px", letterSpacing: "1px" }}>{label}</span>
							</div>
						))}
					</div>
				</div>

				<div style={{ display: "flex", justifyContent: "space-between", color: "#a1a1aa", fontSize: "16px" }}>
					<span>Fast. Private. Free.</span>
					<span>BUILT FOR YOUR DEV FLOW</span>
				</div>
			</div>
		),
		SOCIAL_IMAGE_SIZE
	);
}
