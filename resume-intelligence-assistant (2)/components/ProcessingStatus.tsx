
import React from 'react';
import { ProcessState, ProcessStep } from '../types';
import { Loader2, AlertCircle } from 'lucide-react';

interface Props {
  state: ProcessState;
}

export const ProcessingStatus: React.FC<Props> = ({ state }) => {
  const isError = state.step === ProcessStep.ERROR;

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 text-center space-y-6">
      <div className="relative h-2 w-full bg-slate-100 rounded-full overflow-hidden">
        <div 
          className={`absolute top-0 left-0 h-full transition-all duration-500 rounded-full ${isError ? 'bg-red-500' : 'bg-blue-600'}`}
          style={{ width: `${state.progress}%` }}
        />
      </div>
      
      <div className="flex flex-col items-center gap-4">
        {isError ? (
          <AlertCircle className="w-12 h-12 text-red-500 animate-bounce" />
        ) : (
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
        )}
        
        <div className="space-y-1">
          <h3 className={`text-xl font-bold ${isError ? 'text-red-600' : 'text-slate-800'}`}>
            {state.step.replace('_', ' ')}
          </h3>
          <p className="text-slate-500">{state.message}</p>
        </div>
      </div>

      {!isError && (
        <div className="flex justify-between items-center px-4">
          <StepIndicator active={state.progress >= 20} label="Extract" />
          <div className="flex-1 h-px bg-slate-100 mx-2" />
          <StepIndicator active={state.progress >= 50} label="Enhance" />
          <div className="flex-1 h-px bg-slate-100 mx-2" />
          <StepIndicator active={state.progress >= 80} label="Format" />
        </div>
      )}
    </div>
  );
};

const StepIndicator: React.FC<{active: boolean, label: string}> = ({active, label}) => (
  <div className="flex flex-col items-center gap-1">
    <div className={`w-3 h-3 rounded-full ${active ? 'bg-blue-600 shadow-md shadow-blue-200' : 'bg-slate-200'}`} />
    <span className={`text-[10px] uppercase font-bold tracking-wider ${active ? 'text-blue-600' : 'text-slate-400'}`}>
      {label}
    </span>
  </div>
);
