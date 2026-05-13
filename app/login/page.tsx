import Link from 'next/link'
import { login } from '@/app/actions'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedSearchParams = await searchParams
  const error = resolvedSearchParams.error as string | undefined
  const message = resolvedSearchParams.message as string | undefined

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-[#f8f9fa] px-4 w-full">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-serif font-bold text-slate-900">DevBlog</h1>
        <p className="text-slate-600 mt-3">계정에 로그인하세요</p>
      </div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] p-8 border border-slate-100">
        <form action={login} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              이메일 주소
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-slate-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>
              </div>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="developer@example.com"
                className="block w-full pl-10 pr-3 py-2.5 border-0 bg-[#f4f5f7] rounded-lg text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-[#0066ff] sm:text-sm transition-shadow outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-slate-700">
                비밀번호
              </label>
              <Link href="#" className="text-xs font-medium text-[#0066ff] hover:text-blue-700">
                비밀번호를 잊으셨나요?
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-slate-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                required
                placeholder="••••••••"
                className="block w-full pl-10 pr-3 py-2.5 border-0 bg-[#f4f5f7] rounded-lg text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-[#0066ff] sm:text-sm transition-shadow outline-none"
              />
            </div>
          </div>

          {error && (
            <div className="text-sm text-red-500 bg-red-50 p-3 rounded-lg border border-red-100">
              {error}
            </div>
          )}

          {message && (
            <div className="text-sm text-green-600 bg-green-50 p-3 rounded-lg border border-green-100">
              {message}
            </div>
          )}

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-[#0066ff] hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0066ff] transition-colors"
            >
              로그인
            </button>
          </div>
        </form>
      </div>

      <p className="mt-8 text-center text-sm text-slate-500">
        계정이 없으신가요?{' '}
        <Link href="/signup" className="font-medium text-[#0066ff] hover:text-blue-700">
          회원가입
        </Link>
      </p>
    </div>
  )
}
