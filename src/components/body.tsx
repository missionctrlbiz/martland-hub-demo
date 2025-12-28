import { mtnBrighterSans } from '@/fonts/fonts';

export default function Body({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <body className={`${mtnBrighterSans.className} ${mtnBrighterSans.variable}`} suppressHydrationWarning>
            {children}
        </body>
    );
}
