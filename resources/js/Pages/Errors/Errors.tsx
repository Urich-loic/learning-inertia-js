import { Head, Link } from "@inertiajs/react";
import { useMemo } from "react";

export default function Error({status}: {status: number}) {

 const errorMessage =  useMemo(() => {
        return {
            404: {
                title: "404 - Not Found",
                description: "The page you are looking for could not be found."
            },
            403: {
                title: "403 - Unauthorized",
                description: "You don’t have permission to access this page."
            }
         }[status] || {
        }
    }, []);


    return (
        <>
            <Head title="403 - Unauthorized" />

            <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
                <div className="text-center">
                    <h1 className="text-6xl font-bold text-red-500">{errorMessage.title}</h1>

                    <h2 className="mt-4 text-2xl font-semibold text-gray-800">
                        Access Denied
                    </h2>

                    <p className="mt-2 text-gray-600">
                       {errorMessage.description}
                    </p>

                    <div className="mt-6">
                        <Link
                            href="/dashboard"
                            className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
                        >
                            Go back to Dashboard
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}