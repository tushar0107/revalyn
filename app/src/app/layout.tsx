'use client';
import "./globals.css";
import { Provider } from "react-redux";
import { Header } from "@/components/Header";
import { persistor, store } from "@/redux/store";
import { PersistGate } from "redux-persist/integration/react";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  

  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <Header/>
            {children}
          </PersistGate>
        </Provider>
      </body>
    </html>
  );
}
