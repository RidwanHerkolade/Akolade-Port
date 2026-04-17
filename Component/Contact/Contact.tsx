"use client";
import { useForm } from "react-hook-form";
import { Phone, Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { ContactFormData } from "@/types/Contact";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to send message");
      }
      toast.success("Message sent successfully");
      reset();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Try again.",
      );
    }
  };

  return (
    <section id="Contact" className="w-full bg-black text-white py-14 md:py-20">
      <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Left */}
          <div className="w-full flex flex-col gap-8">
            <div className="w-full flex flex-col gap-4">
              <p className="text-[12px] uppercase tracking-[0.25em] text-[#8750f7] font-semibold">
                Contact
              </p>

              <h2 className="text-[2.2rem] sm:text-[2.8rem] md:text-[3.5rem] font-bold leading-tight">
                Let’s Get In Touch
              </h2>

              <p className="max-w-[500px] text-gray-300 text-[1rem] sm:text-[1.05rem] leading-8">
                I code beautifully simple things and i love what i do. Just
                simple like that!
              </p>
            </div>

            <div className="w-full border border-[#1c1f2b] rounded-[20px] p-5 sm:p-6 md:p-8 flex flex-col gap-6 bg-black">
              <a
                href="tel:+011236548096"
                className="w-full flex items-start gap-4 group"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#8750f7] flex items-center justify-center shrink-0">
                  <Phone size={24} />
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="text-[1.3rem] font-semibold">Phone</h3>
                  <a
                    href="https://wa.me/23432778286?text=Hi%20Ridwan%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20connect."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </a>

              <div className="w-full h-px bg-[#1c1f2b]" />

              <a
                href="mailto:ridwanlasisi3@gmail.com"
                className="w-full flex items-start gap-4 group"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#8750f7] flex items-center justify-center shrink-0">
                  <Mail size={24} />
                </div>

                <div className="flex flex-col gap-1 min-w-0">
                  <h3 className="text-[1.3rem] font-semibold">Email</h3>
                  <p className="text-gray-400 text-[1.1rem] break-all group-hover:text-white transition">
                    ridwanlasisi3@gmail.com
                  </p>
                </div>
              </a>

              <div className="w-full h-px bg-[#1c1f2b]" />

              <a
                href="https://linkedin.com/in/ridwan-akolade"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-start gap-4 group"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#8750f7] flex items-center justify-center shrink-0">
                  <FaLinkedin size={24} />
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="text-[1.3rem] font-semibold">LinkedIn</h3>
                  <p className="text-gray-400 text-[1.1rem] group-hover:text-white transition">
                    linkedin.com/in/ridwan-akolade
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right */}
          <div className="w-full border border-[#1c1f2b] rounded-[20px] p-5 sm:p-6 md:p-8 lg:p-10 bg-black">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="w-full flex flex-col gap-6"
            >
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-3">
                  <label className="uppercase font-semibold">First Name*</label>
                  <input
                    {...register("firstName", {
                      required: "First name is required",
                    })}
                    placeholder="Enter First Name"
                    className="h-14 px-5 rounded-xl border border-[#1c1f2b] bg-transparent focus:border-[#8750f7] outline-none"
                  />
                  {errors.firstName && (
                    <p className="text-red-400 text-sm">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  <label className="uppercase font-semibold">Last Name*</label>
                  <input
                    {...register("lastName", {
                      required: "Last name is required",
                    })}
                    placeholder="Enter Last Name"
                    className="h-14 px-5 rounded-xl border border-[#1c1f2b] bg-transparent focus:border-[#8750f7] outline-none"
                  />
                  {errors.lastName && (
                    <p className="text-red-400 text-sm">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-3">
                  <label className="uppercase font-semibold">Email*</label>
                  <input
                    type="email"
                    {...register("email", {
                      required: "Email is required",
                    })}
                    placeholder="Enter your Email"
                    className="h-14 px-5 rounded-xl border border-[#1c1f2b] bg-transparent focus:border-[#8750f7] outline-none"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-sm">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  <label className="uppercase font-semibold">Phone*</label>
                  <input
                    {...register("phone", {
                      required: "Phone is required",
                    })}
                    placeholder="Enter Phone"
                    className="h-14 px-5 rounded-xl border border-[#1c1f2b] bg-transparent focus:border-[#8750f7] outline-none"
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-sm">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <label className="uppercase font-semibold">Message*</label>
                <textarea
                  rows={5}
                  {...register("message", {
                    required: "Message is required",
                  })}
                  placeholder="Write your message..."
                  className="px-5 py-4 rounded-xl border border-[#1c1f2b] bg-transparent focus:border-[#8750f7] outline-none resize-none"
                />
                {errors.message && (
                  <p className="text-red-400 text-sm">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-fit px-8 py-4 rounded-full bg-[#8750f7] hover:bg-[#7340db] transition disabled:opacity-70 cursor-pointer"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        toastStyle={{
          background: "#111111",
          color: "#fff",
          border: "1px solid #8750f7",
        }}
      />
    </section>
  );
};

export default Contact;
