<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>403 - Forbidden</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    @vite('resources/css/app.css')
</head>
<body class="bg-gray-100 flex items-center justify-center min-h-screen">

    <div class="text-center px-6">
        <h1 class="text-6xl font-bold text-red-500">403</h1>

        <h2 class="mt-4 text-2xl font-semibold text-gray-800">
            Access Denied
        </h2>

        <p class="mt-2 text-gray-600">
            You don’t have permission to access this page.
        </p>

        <div class="mt-6">
            <a href="{{ url('/dashboard') }}"
               class="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition">
                Go back to Dashboard
            </a>
        </div>
    </div>

</body>
</html>