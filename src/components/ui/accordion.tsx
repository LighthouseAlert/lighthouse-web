import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
    value: string
}

interface AccordionContextValue {
    openItems: Set<string>
    toggleItem: (value: string) => void
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null)

const Accordion = ({ children, className }: React.HTMLAttributes<HTMLDivElement>) => {
    const [openItems, setOpenItems] = React.useState<Set<string>>(new Set())

    const toggleItem = React.useCallback((value: string) => {
        setOpenItems((prev) => {
            const next = new Set(prev)
            if (next.has(value)) {
                next.delete(value)
            } else {
                next.add(value)
            }
            return next
        })
    }, [])

    return (
        <AccordionContext.Provider value={{ openItems, toggleItem }}>
            <div className={cn("space-y-2", className)}>{children}</div>
        </AccordionContext.Provider>
    )
}

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
    ({ value, className, children, ...props }, ref) => {
        const context = React.useContext(AccordionContext)
        if (!context) throw new Error("AccordionItem must be used within Accordion")

        return (
            <div
                ref={ref}
                className={cn("border-b border-gray-200", className)}
                {...props}
            >
                {children}
            </div>
        )
    }
)
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef<
    HTMLButtonElement,
    React.ButtonHTMLAttributes<HTMLButtonElement> & { value: string }
>(({ value, className, children, ...props }, ref) => {
    const context = React.useContext(AccordionContext)
    if (!context) throw new Error("AccordionTrigger must be used within Accordion")

    const isOpen = context.openItems.has(value)

    return (
        <button
            ref={ref}
            type="button"
            onClick={() => context.toggleItem(value)}
            className={cn(
                "flex w-full items-center justify-between py-4 text-left font-semibold text-charcoal transition-colors hover:text-cobalt-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500 focus-visible:ring-offset-2",
                className
            )}
            {...props}
            aria-expanded={isOpen}
        >
            {children}
            <ChevronDown
                className={cn("h-5 w-5 text-gray-500 transition-transform", {
                    "rotate-180": isOpen,
                })}
            />
        </button>
    )
})
AccordionTrigger.displayName = "AccordionTrigger"

const AccordionContent = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & { value: string }
>(({ value, className, children, ...props }, ref) => {
    const context = React.useContext(AccordionContext)
    if (!context) throw new Error("AccordionContent must be used within Accordion")

    const isOpen = context.openItems.has(value)

    return (
        <div
            ref={ref}
            className={cn(
                "overflow-hidden transition-all",
                isOpen ? "max-h-96 pb-4" : "max-h-0",
                className
            )}
            {...props}
        >
            <div className="text-gray-600 leading-relaxed">{children}</div>
        </div>
    )
})
AccordionContent.displayName = "AccordionContent"

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }

