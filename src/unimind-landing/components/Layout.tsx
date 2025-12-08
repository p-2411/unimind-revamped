import Footer from "./Footer";
import type { ReactNode } from "react";

type LayoutProps = {
    children: ReactNode;
};

function Layout({children}: LayoutProps){
    return (
        <div>
           <main>
            {children}
           </main>
           <Footer />
        </div>
    );
}
export default Layout;