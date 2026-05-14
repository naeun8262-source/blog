"use client"

import { useEffect, useState, useCallback } from "react"
import { createClient } from "@/utils/supabase/client"
import Image from "next/image"
import Link from "next/link"

type Post = {
  id: string
  title: string
  excerpt: string
  category: string
  image_url: string
  created_at: string
}

export default function ManagePage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchMyPosts = useCallback(async () => {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()

    if (user) {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      if (!error && data) {
        setPosts(data)
      }
    }
    setLoading(false)
  }, [supabase])

  useEffect(() => {
    fetchMyPosts()
  }, [fetchMyPosts])

  async function handleDelete(id: string) {
    if (!confirm("정말 이 게시글을 삭제하시겠습니까?")) return
    
    const { error } = await supabase.from("posts").delete().eq("id", id)
    if (error) {
      alert("삭제 중 오류가 발생했습니다.")
    } else {
      alert("성공적으로 삭제되었습니다.")
      fetchMyPosts()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-gray-100 flex flex-col font-sans">
      <nav className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="text-xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
                신나은의 응급실 업무 메뉴얼
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/write" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors mr-2">
                글쓰기
              </Link>
              <Link href="/manage" className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mr-2 border-b-2 border-indigo-600">
                내 글 관리
              </Link>
              <Link href="/login" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                로그인
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h1 className="text-3xl font-extrabold tracking-tight mb-8">내가 작성한 글</h1>
        
        {loading ? (
          <div className="flex justify-center my-20">
            <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800">
            <p className="text-gray-500 dark:text-gray-400 mb-4">아직 작성한 글이 없습니다.</p>
            <Link href="/write" className="text-indigo-600 hover:underline font-medium">새 글 작성하기</Link>
          </div>
        ) : (
          <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-gray-200 dark:border-zinc-800 overflow-hidden">
            <ul className="divide-y divide-gray-200 dark:divide-zinc-800">
              {posts.map((post) => (
                <li key={post.id} className="p-6 hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors flex flex-col sm:flex-row items-center gap-6">
                  <div className="relative w-full sm:w-40 h-24 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={post.image_url || `https://picsum.photos/seed/${post.id}/400/300`} alt={post.title} fill className="object-cover" />
                  </div>
                  <div className="flex-grow flex flex-col justify-between w-full">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded">
                          {post.category}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(post.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <Link href={`/posts/${post.id}`} className="block">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 hover:text-indigo-600 transition-colors">{post.title}</h3>
                      </Link>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-1">{post.excerpt}</p>
                    </div>
                  </div>
                  <div className="flex sm:flex-col gap-2 w-full sm:w-auto mt-4 sm:mt-0">
                    <Link href={`/edit/${post.id}`} className="flex-1 sm:flex-none text-center px-4 py-2 bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors">
                      수정
                    </Link>
                    <button onClick={() => handleDelete(post.id)} className="flex-1 sm:flex-none text-center px-4 py-2 bg-red-50 text-red-600 text-sm font-medium rounded-lg hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 transition-colors">
                      삭제
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </div>
  )
}
