import { getFormProps, getInputProps, useForm } from "@conform-to/react";
import { parseWithZod } from "@conform-to/zod";
import { redirect, useFetcher } from "react-router";
import z from "zod";
import type { Route } from "./+types/login";

export function meta() {
	return [
		{ title: "Entrar | Task Manager" },
		{
			name: "description",
			content: "Acesse sua conta do task manager.",
		},
	];
}

const schema = z.object({
	email: z.email("E-mail é obrigatório"),
	password: z.string().min(6, "Senha deve ter no mínimo 6 caracteres"),
});

export async function action({ request }: Route.ActionArgs) {
	const formData = await request.formData();

	const submission = parseWithZod(formData, { schema });

	if (submission.status !== "success") {
		return submission.reply();
	}

	return redirect("/loaders");
}

export default function Login({ actionData }: Route.ComponentProps) {
	const fetcher = useFetcher();
	const busy = fetcher.state !== "idle";

	const [form, fields] = useForm({
		lastResult: actionData,
		onValidate({ formData }) {
			return parseWithZod(formData, { schema });
		},
	});

	return (
		<main className="flex flex-col gap-4 min-h-screen items-center justify-center bg-white px-4">
			<h1 className="text-2xl font-bold">Login</h1>
			<div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
				<fetcher.Form
					className="space-y-5"
					method="POST"
					{...getFormProps(form)}
				>
					<div className="space-y-2">
						<label
							className="block text-sm font-medium text-gray-900"
							htmlFor="email"
						>
							Email
						</label>
						<input
							autoComplete="email"
							className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
							{...getInputProps(fields.email, { type: "email" })}
						/>
						{fields.email.errors ? (
							<div className="text-red-600">{fields.email.errors}</div>
						) : null}
					</div>

					<div className="space-y-2">
						<label
							className="block text-sm font-medium text-gray-900"
							htmlFor="password"
						>
							Senha
						</label>
						<input
							autoComplete="current-password"
							className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-200"
							{...getInputProps(fields.password, { type: "password" })}
						/>
						{fields.email.errors ? (
							<div className="text-red-600">{fields.email.errors}</div>
						) : null}
					</div>

					<button
						className="h-11 w-full rounded-lg bg-purple-600 text-sm font-semibold text-white transition hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-200 disabled:opacity-20 disabled:bg-gray-700"
						type="submit"
						disabled={busy}
					>
						Entrar
					</button>
				</fetcher.Form>
			</div>
		</main>
	);
}
