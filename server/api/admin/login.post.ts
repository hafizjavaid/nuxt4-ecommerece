import { v4 as uuidv4 } from "uuid";

export default defineEventHandler(async (event) => {
	const { email, password } = await readValidatedBody(event, body =>
		loginSchema.parse(body),
	);

	const { adminEmail, adminPassword } = useRuntimeConfig();

	if (adminEmail === email && adminPassword === password) {
		const sessionUser = {
			id: uuidv4(),
			email: adminEmail,
			role: "ADMIN",
			name: "Hafiz Javaid Iqbal",
		};

		await setUserSession(event, { user: sessionUser });
		return true;
	}
	else {
		throw createError({
			statusCode: 400,
			statusMessage: "Invalid credentials",
		});
	}
});
