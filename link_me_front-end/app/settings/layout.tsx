import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
    title: "Profile Settings | ProfileLink",
    description: "Customize your ProfileLink profile",
}

export default function SettingsLayout({ children }: { children: ReactNode }) {
    return (
        <div>
            {children}
        </div>
    )
}