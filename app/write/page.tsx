"use client"

import { useState } from "react"
import { createClient } from "@/utils/supabase/client"
import { useRouter } from "next/navigation"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import Link from "next/link"

const CATEGORIES = ["접수", "환자분류", "간호처방", "시술/검사", "서류/동의서", "급여/비급여"]

export default function WritePage() {
  const [title, setTitle] = useState("")
  const [excerpt, setExcerpt] = useState("")
  const [category, setCategory] = useState("접수")
  const [imageUrl, setImageUrl] = useState("")
  const [content, setContent] = useState("")
  const [isPreview, setIsPreview] = useState(false)
  const [loading, setLoading] = useState(false)

  const router = useRouter()
  const supabase = createClient()

  const handlePublish = async () => {
    if (!title || !content) {
      alert("제목과 내용을 모두 입력해주세요.")
      return
    }

    setLoading(true)

    const newPost = {
      title,
      excerpt: excerpt || content.slice(0, 100) + "...",
      category,
      image_url: imageUrl || `https://picsum.photos/seed/${Date.now()}/800/600`,
      content
    }

    const { data, error } = await supabase
      .from("posts")
      .insert([newPost])
      .select()

    if (error) {
      console.error(error)
      alert(`발행 중 오류가 발생했습니다: ${error.message}\n(DB 정책에 INSERT 권한이 있는지 확인해주세요)`)
    } else if (data && data.length > 0) {
      alert("성공적으로 글이 발행되었습니다!")
      router.push(`/posts/${data[0].id}`)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-gray-100 flex flex-col font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="text-xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
                신나은의 응급실 업무 메뉴얼
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/manage"
                className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors mr-4"
              >
                내 글 관리
              </Link>
              <button
                onClick={handlePublish}
                disabled={loading}
                className="px-6 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white text-sm font-medium transition-colors shadow-sm"
              >
                {loading ? "발행 중..." : "발행하기"}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex flex-col h-[calc(100vh-64px)]">

        {/* Settings Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <input
            type="text"
            placeholder="제목을 입력하세요..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="col-span-1 md:col-span-2 text-3xl font-bold bg-transparent border-b border-gray-200 dark:border-zinc-800 focus:outline-none focus:border-indigo-500 py-4 placeholder-gray-400"
          />

          <input
            type="text"
            placeholder="요약문 (선택사항)"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <div className="flex gap-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-1/3"
            >
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="섬네일 이미지 URL (비워두면 랜덤 생성)"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 flex-grow"
            />
          </div>
        </div>

        {/* Editor Area */}
        <div className="flex flex-col flex-grow bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm overflow-hidden mb-8">
          <div className="flex border-b border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-800/50">
            <button
              onClick={() => setIsPreview(false)}
              className={`px-6 py-3 text-sm font-medium transition-colors ${!isPreview ? 'border-b-2 border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
            >
              마크다운 작성
            </button>
            <button
              onClick={() => setIsPreview(true)}
              className={`px-6 py-3 text-sm font-medium transition-colors ${isPreview ? 'border-b-2 border-indigo-600 text-indigo-600 dark:text-indigo-400' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
            >
              미리보기
            </button>
          </div>

          <div className="flex-grow flex relative min-h-[400px]">
            {!isPreview ? (
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="마크다운 형식으로 내용을 작성해주세요..."
                className="absolute inset-0 w-full h-full p-6 bg-transparent border-none focus:outline-none resize-none font-mono text-sm leading-relaxed"
              />
            ) : (
              <div className="absolute inset-0 w-full h-full p-6 overflow-y-auto">
                <div className="prose prose-indigo dark:prose-invert max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {content || "*내용이 없습니다.*"}
                  </ReactMarkdown>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
