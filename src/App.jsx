import HomePage from "@components/HomePage/Homepage";
import { SideBarProvider } from "./contexts/SideBar";
import SideBar from "@components/Sidebar/SideBar";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import routers from "@/routers/routers";
import { Suspense } from "react";
import ToastProvider from "./contexts/ToastProvider";
function App() {
    return (
        <>
            <BrowserRouter>
                <ToastProvider>
                    <SideBarProvider>
                        <SideBar />
                        <Suspense fallback={<div>Loading...</div>}>
                            <Routes>
                                {routers.map((item, index) => {
                                    return (
                                        <Route
                                            path={item.path}
                                            element={<item.component />}
                                            key={index}
                                        />
                                    );
                                })}
                            </Routes>
                        </Suspense>
                    </SideBarProvider>
                </ToastProvider>
            </BrowserRouter>
        </>
    );
}

export default App;
