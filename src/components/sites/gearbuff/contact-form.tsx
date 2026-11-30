"use client";
import { Send } from "lucide-react";

const input = "w-full rounded-[5px] border border-line px-4 py-3 text-[15px] outline-none focus:border-primary";

// No backend: compose an email to the shop.
export function ContactForm({ email }: { email: string }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const body = `Họ tên: ${f.get("name")}\nĐiện thoại: ${f.get("phone")}\nEmail: ${f.get("email")}\n\n${f.get("message")}`;
        window.location.href = `mailto:${email}?subject=${encodeURIComponent("Liên hệ từ website")}&body=${encodeURIComponent(body)}`;
      }}
      className="space-y-3"
    >
      <div className="grid gap-3 md:grid-cols-2">
        <input name="name" required maxLength={100} placeholder="Họ tên (*)" className={input} />
        <input name="phone" required maxLength={30} type="tel" placeholder="Số điện thoại (*)" className={input} />
      </div>
      <input name="email" type="email" maxLength={100} placeholder="Email..." className={input} />
      <textarea name="message" required rows={5} placeholder="Nội dung liên hệ (*)" className={input} />
      <div className="text-center">
        <button className="inline-flex items-center gap-2 rounded-[5px] bg-secondary px-6 py-3 font-medium text-white hover:bg-secondary-hover">
          <Send size={16} /> Gửi ngay
        </button>
      </div>
    </form>
  );
}
