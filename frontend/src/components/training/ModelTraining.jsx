import { useCallback, useEffect, useRef, useState } from 'react';
import Card from '../ui/Card';
import TrainingStages from './TrainingStages';
import MetricsPanel from './MetricsPanel';
import ConfusionMatrix from './ConfusionMatrix';

export default function ModelTraining() {
  const trainingRef = useRef(null);
  const metricsRef = useRef(null);
  const confusionRef = useRef(null);
  const [showMetrics, setShowMetrics] = useState(false);

  const handleStageChange = useCallback((index) => {
    const stage = document.getElementById(`training-stage-${index}`);

    stage?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }, []);
  const [showConfusionMatrix, setShowConfusionMatrix] = useState(false);

  const handleComplete = useCallback(() => {
    setShowMetrics(true);

    setTimeout(() => {
      metricsRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 150);

    setTimeout(() => {
      setShowConfusionMatrix(true);

      setTimeout(() => {
        confusionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }, 150);
    }, 2200);
  }, []);

  const handleReset = useCallback(() => {
    setShowMetrics(false);
    setShowConfusionMatrix(false);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-semibold text-primary sm:text-2xl">
          Model Training
        </h2>
        <p className="mt-1.5 text-sm text-secondary">
          This is a visualization of the training process, not live model training.
        </p>
      </div>

      <div ref={trainingRef}>
        <Card className="p-5 sm:p-6">
          <TrainingStages
            onStageChange={handleStageChange}
            onComplete={handleComplete}
            onReset={handleReset}
          />
        </Card>
      </div>

      {showMetrics && (
        <div ref={metricsRef} className="animate-fade-in">
          <h3 className="mb-3 font-display text-base font-semibold text-primary">
            Model Performance
          </h3>

          <MetricsPanel />

          <p className="mt-3 text-xs leading-relaxed text-muted">
            Performance metrics are based on the project's test dataset and may
            not represent performance on all real-world comments.
          </p>
        </div>
      )}

      {showConfusionMatrix && (
        <div ref={confusionRef} className="animate-fade-in">
          <h3 className="mb-3 font-display text-base font-semibold text-primary">
            Confusion Matrix
          </h3>

          <ConfusionMatrix />
        </div>
      )}
    </div>
  );
}