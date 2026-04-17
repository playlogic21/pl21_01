'use client'
import { useState } from 'react'

const missions = [
  {
    id: 1,
    title: '로봇 움직이기',
    description: '블록으로 로봇을 앞으로 3칸 이동시켜 보세요!',
    difficulty: '쉬움',
    scratchId: '1308290659',
    emoji: '🤖'
  },
  {
    id: 2,
    title: '미로 탈출',
    description: '미로를 빠져나가는 길을 찾아요',
    difficulty: '보통',
    scratchId: null,
    emoji: '🌀'
  },
  {
    id: 3,
    title: '노래 만들기',
    description: '음표 블록으로 멜로디를 만들어요',
    difficulty: '보통',
    scratchId: null,
    emoji: '🎵'
  },
  {
    id: 4,
    title: '색깔 바꾸기',
    description: '캐릭터의 색깔을 바꿔 보아요',
    difficulty: '쉬움',
    scratchId: null,
    emoji: '🎨'
  },
]

export default function Page() {
  const [selected, setSelected] = useState<typeof missions[0] | null>(null)

  const diffColor: Record<string, string> = {
    '쉬움': 'bg-green-100 text-green-700',
    '보통': 'bg-yellow-100 text-yellow-700',
    '어려움': 'bg-red-100 text-red-700',
  }

  if (selected) {
    return (
      <div className="min-h-screen bg-[#f4f8ff] flex flex-col">
        <header className="bg-white border-b px-6 py-3 flex items-center justify-between">
          <span className="text-xl font-bold text-[#2b6ae8]">PlayLogic21</span>
          <button onClick={() => setSelected(null)} className="text-sm text-[#666]">
            ← 미션 목록으로
          </button>
        </header>
        <main className="flex-1 flex flex-col items-center px-4 py-6">
          <div className="w-full max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{selected.emoji}</span>
              <div>
                <h1 className="text-xl font-bold">{selected.title}</h1>
                <p className="text-sm text-[#666]">{selected.description}</p>
              </div>
              <span className={`ml-auto text-xs px-3 py-1 rounded-full ${diffColor[selected.difficulty]}`}>
                {selected.difficulty}
              </span>
            </div>
            <div className="bg-[#e7f0fd] border border-[#2b6ae8] rounded-xl px-4 py-3 mb-4 text-sm text-[#2460d1]">
              💡 힌트: &apos;앞으로 가기&apos; 블록을 3번 사용해보세요
            </div>
            {selected.scratchId ? (
              <div className="bg-white rounded-2xl border overflow-hidden">
                <div className="bg-[#2b6ae8] px-4 py-2">
                  <span className="text-white text-sm">🎮 코딩 실습</span>
                </div>
                <div className="flex justify-center p-4 bg-gray-50">
                  <iframe
                    src={`https://scratch.mit.edu/projects/${selected.scratchId}/embed`}
                    width="485"
                    height="402"
                    allowFullScreen
                    title={selected.title}
                  />
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-dashed border-[#2b6ae8] p-12 text-center">
                <p className="text-4xl mb-3">🔒</p>
                <p className="text-[#666] font-medium">곧 오픈 예정이에요!</p>
              </div>
            )}
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f4f8ff] flex flex-col">
      <header className="bg-white border-b px-6 py-3 flex items-center justify-between sticky top-0">
        <span className="text-xl font-bold text-[#2b6ae8]">PlayLogic21</span>
        <button className="text-sm bg-[#2b6ae8] text-white px-4 py-2 rounded-lg">
          수강 신청 📝
        </button>
      </header>
      <section className="text-center px-6 py-16 bg-white border-b">
        <h1 className="text-3xl font-bold text-[#333] mb-4">
          어린이를 위한<br />창의적인 코딩 교육 플랫폼
        </h1>
        <p className="text-[#666] mb-8">블록 코딩으로 논리적 사고를 키워요 🚀</p>
      </section>
      <section className="px-6 py-12 max-w-3xl mx-auto w-full">
        <h2 className="text-xl font-bold mb-6">미션 선택하기</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {missions.map(m => (
            <button
              key={m.id}
              onClick={() => setSelected(m)}
              className="bg-white rounded-2xl border p-5 text-left hover:border-[#2b6ae8] hover:shadow-md transition-all"
            >
              <div className="flex justify-between mb-2">
                <span className="text-2xl">{m.emoji}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${diffColor[m.difficulty]}`}>
                  {m.difficulty}
                </span>
              </div>
              <p className="font-bold text-[#333]">{m.title}</p>
              <p className="text-sm text-[#666] mt-1">{m.description}</p>
              {m.scratchId && (
                <span className="text-xs text-[#2b6ae8] mt-2 block">▶ 체험 가능</span>
              )}
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}