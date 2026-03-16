export function meta() {
	return [
		{ title: "Entrar | Task Manager" },
		{
			name: "description",
			content: "Acesse sua conta do task manager.",
		},
	];
}

export default function Login() {
	return (
		<main className="flex flex-col gap-4 min-h-screen items-center justify-center bg-white px-4">
			<h1 className="text-2xl font-bold">Login</h1>
			<div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
				<form
					className="space-y-5"
					onSubmit={(event) => event.preventDefault()}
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
							id="email"
							name="email"
							type="email"
						/>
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
							id="password"
							name="password"
							type="password"
						/>
					</div>

					<button
						className="h-11 w-full rounded-lg bg-purple-600 text-sm font-semibold text-white transition hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-200"
						type="submit"
					>
						Entrar
					</button>
				</form>
			</div>
		</main>
	);
}
