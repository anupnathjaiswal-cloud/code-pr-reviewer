import { ModeToggle } from "@/components/ui/mode-toggle";
import Image from "next/image";
import { UserMenuWithSession } from "./features/auth/components/user-menu";

export default function Home() {
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <UserMenuWithSession variant="profile" />
        </div>
    );
}
