import Logo from "@/components/Logo"
import { Outlet } from "react-router-dom"
import { ToastContainer } from "react-toastify"

export default function AuthLayout() {
  return (
    <>
      <div className="relative min-h-screen overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute inset-y-0 left-[8%] w-px bg-slate-900/10" />
          <div className="absolute inset-y-0 right-[14%] w-px bg-slate-900/10" />
          <div className="absolute left-0 right-0 top-[16%] h-px bg-slate-900/10" />
          <div className="absolute left-0 right-0 bottom-[22%] h-px bg-slate-900/10" />
          <div className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-[rgba(47,127,121,0.12)] blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[rgba(199,139,59,0.10)] blur-3xl" />
        </div>

        <div className="relative mx-auto flex min-h-screen max-w-xl items-center px-4 py-6 sm:px-6 lg:py-10">
          <section className="w-full">
            <div className="w-full rounded-[32px] border border-slate-900/10 bg-[rgba(246,249,252,0.88)] p-5 shadow-[0_30px_90px_rgba(17,32,49,0.08)] backdrop-blur-xl sm:p-7 lg:p-8">
              <Logo />
              <div className="mt-5 border-t border-slate-900/10 pt-5">
                <Outlet/>
              </div>
            </div>
          </section>
        </div>
      </div>
      <ToastContainer
        pauseOnHover={false}
        pauseOnFocusLoss={false}
      />
    </>
  )
}
