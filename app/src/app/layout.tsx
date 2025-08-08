'use client';
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Provider } from "react-redux";
import { Header } from "@/components/Header";
import store from "@/redux/store";
import { useEffect, useState } from "react";
import { Alert } from "@/components/Utilities";
import { AppContext } from "@/redux/AppContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

interface Message{
  type:string;
  msg:string;
}
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
   const [messages, setMessages] = useState<Array<Message>>([
  ]);
  // { type: 'error', msg: 'Error message' },
  // { type: 'info', msg: 'info message' },
  // { type: 'success', msg: 'success message' },

  useEffect(()=>{
    let arr = [...messages];
    setTimeout(() => {
      arr.pop();
      setMessages([...arr]);
    }, 2000);
  },[messages.length]);

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Provider store={store}>
            <Header/>
            {children}

            <div id="alert-messages">
              {messages.length ? messages.map((msg,ind)=>{
                return(
                  <Alert message={msg} key={ind}/>
                )
              }):null}  
            </div>
        </Provider>
      </body>
    </html>
  );
}
