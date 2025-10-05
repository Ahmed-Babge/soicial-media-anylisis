
import React, { useState, useCallback, useEffect } from 'react';
import { generateSocialMediaAnalysis } from './services/geminiService';
import type { AnalysisReport, PlatformAnalysis, ContentIdea, BeforeAfterMetric } from './types';
import { InstagramIcon, XIcon, TikTokIcon, LightbulbIcon, ChartBarIcon, ClipboardListIcon, ArrowRightIcon } from './components/icons';

// FIX: Replaced `JSX.Element` with `React.ReactElement` to resolve "Cannot find namespace 'JSX'" error.
const platformIcons: { [key: string]: React.ReactElement } = {
  Instagram: <InstagramIcon className="w-8 h-8 text-pink-500" />,
  X: <XIcon className="w-7 h-7" />,
  TikTok: <TikTokIcon className="w-7 h-7" />,
};

// FIX: Replaced `JSX.Element` with `React.ReactElement` to resolve "Cannot find namespace 'JSX'" error.
const Card: React.FC<{ title: string; icon: React.ReactElement; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-[1.02] transition-transform duration-300">
    <div className="p-6">
      <div className="flex items-center space-x-4 rtl:space-x-reverse mb-4">
        <div className="flex-shrink-0">{icon}</div>
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      </div>
      <div className="text-gray-600 space-y-3">{children}</div>
    </div>
  </div>
);

const PlatformAnalysisCard: React.FC<{ analysis: PlatformAnalysis | null }> = ({ analysis }) => {
  if (!analysis) return null;

  const renderList = (title: string, items: string[], color: 'green' | 'red') => (
    <div>
      <h4 className={`font-semibold text-lg mb-2 text-gray-700`}>{title}</h4>
      <ul className={`space-y-2 list-inside`}>
        {items.map((item, index) => (
          <li key={index} className="flex items-start">
            <span className={`mr-2 rtl:ml-2 mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-${color}-500`}></span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="space-y-8">
      <Card title="تحليل الأداء" icon={<ChartBarIcon className="w-8 h-8 text-blue-500" />}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {renderList('نقاط القوة', analysis.strengths, 'green')}
          {renderList('نقاط الضعف', analysis.weaknesses, 'red')}
        </div>
      </Card>
      
      <Card title="الأخطاء والحلول" icon={<LightbulbIcon className="w-8 h-8 text-yellow-500" />}>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {renderList('الأخطاء الحالية', analysis.currentMistakes, 'red')}
          {renderList('الحلول والتوصيات', analysis.solutions, 'green')}
        </div>
      </Card>

      <Card title="البايو المقترح" icon={<ClipboardListIcon className="w-8 h-8 text-purple-500" />}>
        <p className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-gray-700 leading-relaxed whitespace-pre-wrap">{analysis.suggestedBio}</p>
      </Card>

      <Card title="أفكار للمحتوى" icon={<LightbulbIcon className="w-8 h-8 text-green-500" />}>
        <div className="space-y-4">
          {analysis.contentIdeas.map((idea, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
              <div className="flex items-center mb-2">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${idea.type === 'video' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
                  {idea.type === 'video' ? 'فيديو' : 'منشور'}
                </span>
                <h5 className="font-bold text-gray-800 mr-3 rtl:ml-3">{idea.title}</h5>
              </div>
              <p className="text-sm text-gray-600">{idea.description}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card title="مقارنة الأداء: قبل وبعد" icon={<ChartBarIcon className="w-8 h-8 text-indigo-500" />}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100">
              <tr>
                <th scope="col" className="px-6 py-3">المقياس</th>
                <th scope="col" className="px-6 py-3">الوضع الحالي</th>
                <th scope="col" className="px-6 py-3">الوضع المستهدف</th>
              </tr>
            </thead>
            <tbody>
              {analysis.beforeAfter.map((metric, index) => (
                <tr key={index} className="bg-white border-b hover:bg-gray-50">
                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{metric.metric}</th>
                  <td className="px-6 py-4">{metric.current}</td>
                  <td className="px-6 py-4 text-green-600 font-semibold flex items-center">{metric.target} <ArrowRightIcon className="w-4 h-4 mr-2 rtl:ml-2 transform rotate-180" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

const LoadingSkeleton = () => (
    <div className="space-y-8 animate-pulse">
        {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center space-x-4 rtl:space-x-reverse mb-4">
                    <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                    <div className="h-6 w-1/3 bg-gray-200 rounded"></div>
                </div>
                <div className="space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
            </div>
        ))}
    </div>
);


const App: React.FC = () => {
  const [analysis, setAnalysis] = useState<AnalysisReport | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'Instagram' | 'X' | 'TikTok'>('Instagram');

  const fetchAnalysis = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateSocialMediaAnalysis();
      setAnalysis(result);
    } catch (err) {
      setError('حدث خطأ أثناء تحليل البيانات. يرجى المحاولة مرة أخرى.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnalysis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getAnalysisForTab = (): PlatformAnalysis | null => {
    if (!analysis) return null;
    switch (activeTab) {
      case 'Instagram': return analysis.instagram;
      case 'X': return analysis.x;
      case 'TikTok': return analysis.tiktok;
      default: return null;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen text-gray-900">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">لوحة تحليل استراتيجية التواصل الاجتماعي</h1>
                <button
                    onClick={fetchAnalysis}
                    disabled={isLoading}
                    className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors duration-300"
                >
                    {isLoading ? 'جاري التحليل...' : 'إعادة التحليل'}
                </button>
            </div>
            <p className="mt-2 text-gray-500">تحليل مدعوم بالذكاء الاصطناعي لحسابات جمعية عمارة المساجد (@eimara_sa)</p>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md" role="alert">
            <p className="font-bold">خطأ</p>
            <p>{error}</p>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-md p-2 mb-8">
          <div className="flex justify-around">
            {(['Instagram', 'X', 'TikTok'] as const).map(platform => (
              <button
                key={platform}
                onClick={() => setActiveTab(platform)}
                className={`w-full flex justify-center items-center space-x-2 rtl:space-x-reverse py-3 px-4 font-bold rounded-lg transition-colors duration-300 ${
                  activeTab === platform ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {platformIcons[platform]}
                <span className="hidden sm:inline">{platform}</span>
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <LoadingSkeleton />
        ) : (
          <PlatformAnalysisCard analysis={getAnalysisForTab()} />
        )}
      </main>

       <footer className="text-center py-6 text-gray-500 text-sm">
         <p>تم إنشاؤه بواسطة مهندس React خبير بواجهة برمجة تطبيقات Gemini.</p>
       </footer>
    </div>
  );
};

export default App;