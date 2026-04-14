export default function RootLayout({ children }) {
  return (
    <html>
      <body style={{background:'#0b0f19',color:'white',fontFamily:'sans-serif'}}>
        {children}
      </body>
    </html>
  );
}