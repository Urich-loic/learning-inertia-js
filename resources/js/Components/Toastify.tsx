import { PageProps } from "@/types";
import { usePage } from "@inertiajs/react";
import { useEffect } from "react";
import toast, { Toaster, ToastOptions } from "react-hot-toast";

export default function Toastify() {

const { props } = usePage<PageProps>();
useEffect(() => {
    const message = props.message;

    if (!message?.body) return;

    const options: ToastOptions = {
        position: "top-right",
        duration: 3000,
    };

    const showToast =
        message.type === "success" ? toast.success : toast.error;

    showToast(message.body, options);
}, [props.message]);



    return (
        <div>
            <Toaster />
        </div>
    );
}
