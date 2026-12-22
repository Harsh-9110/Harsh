import "./globals.css"
import Header from '../components/Header';
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"


export const metadata = {
  title: "Harsh — Software Engineer Portfolio",
  description: "Portfolio of Harsh, software engineer — projects, skills and experience in web development, DevOps and AI/ML. Developed by Harsh.",keywords:["Harsh","software engineer","portfolio","web developer","DevOps","AI ML"],authors:[{name:"Harsh"}],robots:{index:true,follow:true},metadataBase:new URL("https://harsh0911.vercel.app"),alternates:{canonical:"/"},openGraph:{title:"Harsh — Software Engineer Portfolio",description:"Portfolio of Harsh, software engineer — projects, skills and experience in web development, DevOps and AI/ML.",url:"https://harsh0911.vercel.app/",siteName:"Harsh",type:"website"},twitter:{card:"summary",title:"Harsh — Software Engineer Portfolio",description:"Portfolio of Harsh, software engineer — projects, skills and experience."},
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="StKnFVMdxYtC2pDJPSr7oQjfKmXrAl1UXRLLkokFj8o" />
        <meta name="google-site-verification" content="P2_1zWxkE0R-QmgUGw4dGpmHqVlIO0X-SaoFDdH-ciM" />
    <meta name="google-site-verification" content="ax_aWO9WA22OUbeDC3IzDZ70Jps2NTW1qaxWt0siF_M" />
      </head>
      <body >
        <Header />
        <SpeedInsights/>
        <Analytics/>
        {children}
      </body>
    </html>
  )
}
