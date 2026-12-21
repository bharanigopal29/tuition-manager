import { useQuery } from '@tanstack/react-query';
import { api } from './api/client';

type HealthResponse = { ok: boolean };

export default function App() {
  const { data, isLoading, error } = useQuery<HealthResponse>({
    queryKey: ['health'],
    queryFn: async () => (await api.get<HealthResponse>('/health')).data,
  });

  if (isLoading) return <p className="p-6">Checking server...</p>;
  if (error) return <p className="p-6 text-red-600">Server not reachable</p>;
  return (
    <p className="p-6 text-green-600">Server OK: {JSON.stringify(data)}</p>
  );
}