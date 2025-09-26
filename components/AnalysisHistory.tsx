import React from 'react';
import { StoredAnalysis } from '../types';
import { ClockIcon, ArrowUpIcon, ArrowDownIcon } from './icons';

interface AnalysisHistoryProps {
  history: StoredAnalysis[];
}

const FollowerChange: React.FC<{ change: number }> = ({ change }) => {
    if (change === 0) return null;

    const isPositive = change > 0;
    const color = isPositive ? 'text-green-400' : 'text-red-400';
    const Icon = isPositive ? ArrowUpIcon : ArrowDownIcon;

    return (
        <span className={`flex items-center text-sm font-semibold ${color}`}>
            <Icon className="w-4 h-4 mr-1" />
            {isPositive ? '+' : ''}{change.toLocaleString()}
        </span>
    );
};


const AnalysisHistory: React.FC<AnalysisHistoryProps> = ({ history }) => {
  return (
    <div className="flow-root">
      <ul role="list" className="-mb-8">
        {history.map((item, itemIdx) => {
          const prevFollowers = itemIdx > 0 ? history[itemIdx - 1].followers : null;
          const followerChange = (item.followers !== null && prevFollowers !== null) ? item.followers - prevFollowers : 0;
          
          return (
            <li key={item.timestamp}>
              <div className="relative pb-8">
                {itemIdx !== history.length - 1 ? (
                  <span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-brand-gray" aria-hidden="true" />
                ) : null}
                <div className="relative flex items-start space-x-4">
                  <div>
                    <span className="h-8 w-8 rounded-full bg-brand-gray flex items-center justify-center ring-8 ring-brand-light-dark">
                      <ClockIcon className="h-5 w-5 text-gray-300" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 pt-1.5">
                    <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-400">
                            {new Date(item.timestamp).toLocaleString()}
                        </p>
                        {itemIdx > 0 && <FollowerChange change={followerChange} />}
                    </div>
                    <div className="mt-1 text-md text-white">
                        <span className={item.result.is_fake ? 'text-red-400' : 'text-green-400'}>
                            {item.result.is_fake ? 'Likely Fake' : 'Likely Genuine'}
                        </span>
                        <span className="text-gray-400"> - {item.result.confidence_score}% Confidence</span>
                    </div>
                     <p className="text-sm text-gray-400 mt-1">
                        Followers: {item.followers !== null ? item.followers.toLocaleString() : 'N/A'}
                     </p>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  );
};

export default AnalysisHistory;