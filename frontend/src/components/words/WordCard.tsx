import { Card as UICard } from "@/components/ui/card"

interface WordCardProps {
  word: {
    text: string
    phonetic: string
    partOfSpeech: string
    definitions: { meaning: string; chinese: string }[]
    audioUrl?: string
  }
  onPronounce?: () => void
  onPractice?: (type: string) => void
  className?: string
}

export function WordCard({ word, onPronounce, onPractice, className }: WordCardProps) {
  return (
    <UICard className={className}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">{word.text}</h3>
            <p className="text-sm text-gray-600 mt-1">{word.phonetic}</p>
            <span className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full mt-2">
              {word.partOfSpeech}
            </span>
          </div>
          <button
            onClick={onPronounce}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="播放发音"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            </svg>
          </button>
        </div>

        <div className="space-y-3 mb-6">
          {word.definitions.map((definition, index) => (
            <div key={index} className="border-l-4 border-blue-200 pl-4">
              <p className="text-gray-800">{definition.meaning}</p>
              <p className="text-sm text-gray-600 mt-1">{definition.chinese}</p>
            </div>
          ))}
        </div>

        {onPractice && (
          <div className="flex gap-2">
            <button
              onClick={() => onPractice('listening')}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              听力练习
            </button>
            <button
              onClick={() => onPractice('speaking')}
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              口语练习
            </button>
            <button
              onClick={() => onPractice('reading')}
              className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
            >
              阅读练习
            </button>
            <button
              onClick={() => onPractice('writing')}
              className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm"
            >
              写作练习
            </button>
          </div>
        )}
      </div>
    </UICard>
  )
}