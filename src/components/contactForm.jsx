import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .sendForm(
        `${import.meta.env.VITE_EMAILJS_SERVICE_ID}`, // Replace with your Service ID
        `${import.meta.env.VITE_EMAILJS_TEMPLATE_ID}`, // Replace with your Template ID
        form.current,
        `${import.meta.env.VITE_EMAILJS_PUBLIC_KEY}`, // Replace with your Public Key
      )
      .then(
        () => {
          setStatus("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          setStatus("Failed to send message. Try again.");
          console.error("EmailJS Error:", error.text);
        },
      );
  };

  return (
    <div className="max-w-[40%] border mx-auto my-10 p-6 bg-slate-900 rounded-lg shadow-xl text-white">
      <h2 className="text-2xl font-bold mb-6 text-center">Contact Me</h2>
      <form ref={form} onSubmit={sendEmail} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            required
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded focus:outline-none focus:border-yellow-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Subject</label>
          <input
            type="text"
            name="subject"
            required
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded focus:outline-none focus:border-yellow-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="reply-to"
            required
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded focus:outline-none focus:border-yellow-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea
            name="message"
            required
            rows="4"
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded focus:outline-none focus:border-yellow-500"
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full py-2 bg-yellow-500 hover:bg-yellow-600 text-slate-950 font-bold rounded transition-colors duration-300"
        >
          Send Message
        </button>
      </form>
      {status && (
        <p className="mt-4 text-center text-sm font-medium text-yellow-400">
          {status}
        </p>
      )}
    </div>
  );
};

export default ContactForm;
