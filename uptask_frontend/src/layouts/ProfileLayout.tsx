import Tabs from "@/components/profile/Tabs";
import { Outlet } from "react-router-dom";


export default function ProfileLayout() {
  return (
    <>
        <div className="page-shell">
          <Tabs/>
        </div>
        <Outlet/>
    </>
  )
}
