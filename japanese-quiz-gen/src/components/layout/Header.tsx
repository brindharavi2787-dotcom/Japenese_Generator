import { User } from "lucide-react"
import { Button } from "../ui/Button"

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-600 to-primary-700 text-white font-bold font-heading shadow-sm">
                        J
                    </div>
                    <span className="text-lg font-heading font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-700 tracking-tight">
                        Japanese Quiz Generator
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                        <div className="flex flex-col items-end hidden sm:flex">
                            <span className="text-sm font-semibold text-gray-900 leading-none">Tutor Name</span>
                            <span className="text-xs text-gray-500">Sensei</span>
                        </div>
                        <Button variant="ghost" size="icon" className="rounded-full">
                            <User className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    )
}
