import React from 'react';
import { AnalysisResult as AnalysisResultType, StoredAnalysis } from '../types';
import GaugeChart from './GaugeChart';
import Flag from './Flag';
import AnalysisHistory from './AnalysisHistory';
import { AlertTriangleIcon, InfoIcon } from './icons';

interface AnalysisResultProps {
  result: AnalysisResultType | null;
  history: StoredAnalysis[];
  isLoading: boolean;
  error: string | null;
}

const LoadingSkeleton: React.FC = () => (
    <div className="bg-brand-light-dark p-6 rounded-xl shadow-lg border border-brand-gray/20 animate-pulse-fast">
        <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-48 h-48 bg-brand-gray/50 rounded-full"></div>
            <div className="flex-1 w-full">
                <div className="h-8 bg-brand-gray/50 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-brand-gray/50 rounded w-full mb-2"></div>
                <div className="h-4 bg-brand-gray/50 rounded w-5/6 mb-6"></div>
                <div className="h-6 bg-brand-gray/50 rounded w-1/3 mb-4"></div>
                <div className="flex flex-wrap gap-2">
                    <div className="h-8 bg-brand-gray/50 rounded-full w-24"></div>
                    <div className="h-8 bg-brand-gray/50 rounded-full w-32"></div>
                    <div className="h-8 bg-brand-gray/50 rounded-full w-28"></div>
                </div>
            </div>
        </div>
    </div>
);

const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, history, isLoading, error }) => {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg flex items-center" role="alert">
        <AlertTriangleIcon className="h-6 w-6 mr-3 text-red-400" />
        <span className="block sm:inline">{error}</span>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="text-center py-10 px-6 bg-brand-light-dark rounded-xl border border-dashed border-brand-gray/30">
        <InfoIcon className="mx-auto h-12 w-12 text-brand-gray" />
        <h3 className="mt-2 text-lg font-medium text-gray-300">Awaiting Analysis</h3>
        <p className="mt-1 text-gray-400">Your profile analysis results will appear here.</p>
      </div>
    );
  }

  const resultText = result.is_fake ? 'Likely Fake Profile' : 'Likely Genuine Profile';
  const resultColor = result.is_fake ? 'text-red-400' : 'text-green-400';

  return (
    <div className="bg-brand-light-dark p-6 sm:p-8 rounded-xl shadow-2xl border border-brand-gray/20 animate-fade-in">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
            <div className="flex-shrink-0">
                <GaugeChart score={result.confidence_score} />
            </div>
            <div className="flex-1 text-center md:text-left">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-blue">Analysis Complete</h2>
                <p className={`text-3xl font-bold mt-1 ${resultColor}`}>{resultText}</p>
                <p className="mt-4 text-gray-300">{result.reasoning}</p>
            </div>
        </div>
        
        {result.flags.length > 0 && (
            <div className="mt-8 border-t border-brand-gray/20 pt-6">
                <h3 className="text-lg font-semibold text-white mb-4">Detected Flags</h3>
                <div className="flex flex-wrap gap-3">
                    {result.flags.map((flag, index) => (
                        <Flag key={index} flag={flag} />
                    ))}
                </div>
            </div>
        )}

        {history.length > 1 && (
             <div className="mt-8 border-t border-brand-gray/20 pt-6">
                <h3 className="text-lg font-semibold text-white mb-4">Analysis History</h3>
                <AnalysisHistory history={history} />
            </div>
        )}
    </div>
  );
};

export default AnalysisResult;