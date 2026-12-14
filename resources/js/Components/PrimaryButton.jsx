export default function PrimaryButton({
    className = '',
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            className={
                `inline-flex items-center justify-center rounded-xl border border-transparent bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-[0.85rem] font-semibold text-white shadow-md shadow-indigo-600/25 transition duration-150 ease-in-out hover:opacity-95 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 ${
                    disabled && 'opacity-25'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
