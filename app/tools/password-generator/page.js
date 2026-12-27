import PasswordGenerator from "@/features/tools/password-generator/PasswordGenerator";

export const metadata = {
	title: "Password Generator",
	description:
		"Generate secure, customizable passwords with configurable length and character sets.",
};

export default function PasswordGeneratorPage() {
	return <PasswordGenerator />;
}