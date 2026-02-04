import React, { useState } from "react";
import { BsFillSendFill } from "react-icons/bs";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";

export function ContactForm() {
    const [formData, setFormData] = useState<{
        name: string;
        email: string;
        subject: string;
        message: string;
    }>({ name: "", email: "", subject: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { name, email, subject, message } = formData;

    function onChange(e: any) {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.id]: e.target.value,
        }));
    }

    function onSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (name === "") {
            toast.error("Please enter your name");
            return;
        } else if (email === "") {
            toast.error("Please enter your email");
            return;
        } else if (!validateEmail(email)) {
            toast.error("Please enter a valid email");
            return;
        } else if (subject === "") {
            toast.error("Please enter a subject");
            return;
        } else if (message === "") {
            toast.error("Please enter a message");
            return;
        }

        setIsSubmitting(true);

        // Define the email parameters
        const params = {
            from_name: name,
            from_email: email,
            to_name: "Jesse",
            to_email: "jgermaincontact@gmail.com",
            subject: "New Contact Form Submission",
            message: message,
        };

        emailjs
            .send(
                process.env.REACT_APP_SERVICE_NUMBER!,
                process.env.REACT_APP_TEMPLATE_NUMBER!,
                params,
                process.env.REACT_APP_PUBLIC_ID!,
            )
            .then(
                (result) => {
                    toast.success("Message sent successfully!");
                    setFormData({
                        name: "",
                        email: "",
                        subject: "",
                        message: "",
                    });
                    setIsSubmitting(false);
                },
                (error) => {
                    toast.error("Failed to send message");
                    setIsSubmitting(false);
                },
            );
    }

    // Code Source: https://stackoverflow.com/a/7635612
    function validateEmail(email: string) {
        var reg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;

        if (reg.test(email) === false) {
            return false;
        }

        return true;
    }

    return (
        <form className="space-y-5" onSubmit={onSubmit}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                    <label
                        htmlFor="name"
                        className="mb-2 block text-sm text-secondaryText"
                    >
                        Name
                    </label>
                    <input
                        value={name}
                        id="name"
                        type="text"
                        onChange={onChange}
                        className="bg-black/40 text-white h-11 w-full rounded-lg border border-primary/25 px-4 transition-colors duration-200 placeholder:text-secondaryText/50 focus:border-[#6B8BFF]/50 focus:outline-none"
                        placeholder="Your name"
                    />
                </div>
                <div>
                    <label
                        htmlFor="email"
                        className="mb-2 block text-sm text-secondaryText"
                    >
                        Email
                    </label>
                    <input
                        value={email}
                        id="email"
                        onChange={onChange}
                        type="email"
                        className="bg-black/40 text-white h-11 w-full rounded-lg border border-primary/25 px-4 transition-colors duration-200 placeholder:text-secondaryText/50 focus:border-[#6B8BFF]/50 focus:outline-none"
                        placeholder="your@email.com"
                    />
                </div>
            </div>

            <div>
                <label
                    htmlFor="subject"
                    className="mb-2 block text-sm text-secondaryText"
                >
                    Subject
                </label>
                <input
                    value={subject}
                    id="subject"
                    onChange={onChange}
                    type="text"
                    className="bg-black/40 text-white h-11 w-full rounded-lg border border-primary/25 px-4 transition-colors duration-200 placeholder:text-secondaryText/50 focus:border-[#6B8BFF]/50 focus:outline-none"
                    placeholder="What's this about?"
                />
            </div>

            <div>
                <label
                    htmlFor="message"
                    className="mb-2 block text-sm text-secondaryText"
                >
                    Message
                </label>
                <textarea
                    value={message}
                    id="message"
                    onChange={onChange}
                    rows={5}
                    className="bg-black/40 text-white w-full rounded-lg border border-primary/25 px-4 py-3 transition-colors duration-200 placeholder:text-secondaryText/50 focus:border-[#6B8BFF]/50 focus:outline-none"
                    placeholder="Your message..."
                />
            </div>

            <button
                className="text-white flex h-11 items-center gap-2 rounded-lg bg-[#6B8BFF]/20 px-6 font-medium transition-all duration-200 hover:bg-[#6B8BFF]/30 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                type="submit"
                disabled={isSubmitting}
            >
                {isSubmitting ? (
                    <>
                        <div className="border-white border-t-transparent h-4 w-4 animate-spin rounded-full border-2" />
                        <span>Sending...</span>
                    </>
                ) : (
                    <>
                        <BsFillSendFill size={16} />
                        <span>Send Message</span>
                    </>
                )}
            </button>
        </form>
    );
}
