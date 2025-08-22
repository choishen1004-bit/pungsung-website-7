import './globals.css'

export const metadata = {
  title: '풍성공영',
  description: '우레탄 뿜칠 및 건축 방수 시공 전문 기업',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
