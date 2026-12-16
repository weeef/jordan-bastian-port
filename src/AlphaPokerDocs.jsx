import { useLayoutEffect, useRef } from 'react';
import { FileText, X } from 'lucide-react';

const H = ({ children }) => (
  <h4 className="font-display font-semibold text-fg border-b border-edge pb-2 mb-4 mt-8 first:mt-0">{children}</h4>
);

const PARAM_GRID = `param_grid = [
  { # Null Model
    'classifier': [DummyClassifier(strategy='most_frequent', random_state=seed)]
  },
  { # KNN
    'classifier': [KNeighborsClassifier()],
    'classifier__n_neighbors': [50, 120, 500, 1000]
  },
  { # Neural Net
    'classifier': [MLPClassifier(random_state=seed, max_iter=1000, early_stopping=True)],
    'classifier__hidden_layer_sizes': [(12,24), (12,25), (12,16)],
    'classifier__activation': ['relu', 'tanh', 'logistic'],
    'classifier__solver': ['adam', 'sgd'],
    'classifier__alpha': [1e-5, 1e-6, 1e-7],
    'classifier__learning_rate': ['constant', 'adaptive'],
    'classifier__learning_rate_init': [1e-4, 1e-3, 1e-2, 1]
  }
]`;

// The AlphaPoker write-up, in a modal <dialog> so Escape closes it and focus stays inside.
export default function AlphaPokerDocs({ onClose }) {
  const dialog = useRef(null);

  useLayoutEffect(() => {
    const el = dialog.current;
    const overflow = document.body.style.overflow;
    el.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      el.close();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label="AlphaPoker ML documentation"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      className="p-0 w-[calc(100%-2rem)] max-w-3xl max-h-[85vh] rounded-2xl bg-panel text-fg border border-edge shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col max-h-[85vh]">
        <div className="flex items-center justify-between p-5 border-b border-edge">
          <h3 className="font-display font-semibold text-lg flex items-center"><FileText className="mr-2 w-5 h-5 text-accent" /> AlphaPoker ML Documentation</h3>
          <button onClick={onClose} aria-label="Close" className="text-dim hover:text-fg p-2 rounded-lg hover:bg-raise transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 md:p-8 overflow-y-auto text-sm md:text-base text-dim leading-relaxed">
          <H>Dataset Selection</H>
          <p>We chose the poker dataset with the goal of making a model that can correctly identify poker hands.</p>

          <H>EDA & Data Cleaning</H>
          <p>No missing values; the data itself is already pretty 'clean' by default as it was intentionally crafted instead of collected data. No data cleaning needed.</p>

          <H>Model Selection</H>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-fg">Null Model:</strong> Set everything as majority class.</li>
            <li><strong className="text-fg">Simple model:</strong> KNN.</li>
            <li><strong className="text-fg">Complex model:</strong> Neural Net (MLPClassifier).</li>
          </ul>

          <H>Model Tuning Documentation/Notes</H>
          <p className="italic mb-4">Note: While testing and fine-tuning, each iteration was taking hours, so we decided to start documenting in case we don't get results that are as good as we would want them to be.</p>

          <div className="bg-raise p-4 rounded-lg border border-edge mb-4">
            <strong className="block text-fg mb-2">KNN → Decision Tree</strong>
            <p>Changed from KNN to Decision Tree as we realized KNN is not great with huge datasets due to the curse of dimensionality.</p>
          </div>

          <div className="bg-raise p-4 rounded-lg border border-edge">
            <strong className="block text-fg mb-2">Neural Net - MLPClassifier Iterations</strong>
            <ul className="list-disc pl-5 space-y-1">
              <li>Tried with and without StandardScaler (Accuracy was worse without it).</li>
              <li>Changed solver from 'lbfgs' to 'adam' (Increased overall execution time).</li>
              <li>Tinkered with different alphas. Best alpha we found for our use case was <code className="font-mono text-accent">1e-5</code>.</li>
              <li>Tested various different amounts of hidden layers. Best solution currently for <code className="font-mono text-accent">hidden_layer_sizes = (12,24)</code>.</li>
              <li>Changed <code className="font-mono text-accent">max_iter</code> to 1000 since old solver needed more iterations.</li>
              <li>Tried various activation functions (Logistics regression performed poorly). Best function so far: <strong className="text-fg">Tanh</strong>.</li>
              <li>Included early stopping (<code className="font-mono text-accent">early_stopping = true</code>) to prevent overfitting and reduce training time.</li>
            </ul>
          </div>

          <H>Final Execution & GridSearch</H>
          <p className="mb-4">We decided to run one big batch of GridSearch overnight. To handle long runtimes, we optimized our environment utilizing Colab's Machine Learning runtime types.</p>
          <pre className="bg-canvas text-accent p-4 rounded-lg border border-edge font-mono text-xs overflow-x-auto mb-6">{PARAM_GRID}</pre>

          <div className="border-l-4 border-accent bg-accent/10 p-4 text-fg">
            <strong>Result:</strong> We achieved an accuracy of <strong className="text-accent">99.8%</strong>, which is as good as it gets. Cut down final hyperparameter searches to maintain speed.
          </div>
        </div>
      </div>
    </dialog>
  );
}
