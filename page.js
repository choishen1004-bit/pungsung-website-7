export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold text-blue-700">풍성공영</h1>
      <p className="mt-4 text-lg text-gray-700">우레탄 뿜칠 · 건축 방수 시공 전문</p>
      <a
        href="mailto:contact@pungsung.com"
        className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
      >
        시공 의뢰하기
      </a>
    </main>
  )
}
