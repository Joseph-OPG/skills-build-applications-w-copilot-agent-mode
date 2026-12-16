import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type Suggestion = { title: string; reason?: string };

function loadSuggestions() {
  const userEmail = encodeURIComponent('mona@example.com');
  return getJson<{ suggestions: Suggestion[] }>(`/api/workouts/suggestions/${userEmail}`)
    .then(({ suggestions }) => suggestions);
}

export default function Workouts() {
  return (
    <CapabilityCard
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      emptyMessage="No workout suggestions yet."
      load={loadSuggestions}
      renderItem={(suggestion) => (
        <><strong>{suggestion.title}</strong>{suggestion.reason ? ` — ${suggestion.reason}` : ''}</>
      )}
    />
  );
}
