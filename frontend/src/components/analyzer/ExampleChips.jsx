import { EXAMPLE_COMMENTS } from '../../data/mockData';

const CATEGORY_TONE = {
  'English Toxic': 'hover:border-toxic-500/40 hover:text-toxic-500',
  'Hindi Toxic': 'hover:border-toxic-500/40 hover:text-toxic-500',
  'Hinglish Toxic': 'hover:border-toxic-500/40 hover:text-toxic-500',
  'English Non-Toxic': 'hover:border-success-500/40 hover:text-success-500',
  'Hindi Non-Toxic': 'hover:border-success-500/40 hover:text-success-500',
  'Hinglish Non-Toxic': 'hover:border-success-500/40 hover:text-success-500',
};

export default function ExampleChips({ onPick }) {
  const categories = Object.keys(EXAMPLE_COMMENTS);

  const handlePick = (category) => {
    const options = EXAMPLE_COMMENTS[category];
    const choice = options[Math.floor(Math.random() * options.length)];
    onPick(choice);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => handlePick(category)}
          className={`focus-ring rounded-full border border-hair bg-surface-2 px-3.5 py-1.5 text-xs font-medium
            text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-3
            ${CATEGORY_TONE[category]}`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
