import ColorConverter from "@/features/tools/color-converter/ColorConverter";

export const metadata = {
	title: "Color Converter",
	description: "Convert colors between HEX, RGB, and HSL formats."
};

export default function ColorConverterPage() {
	return <ColorConverter />;
}
