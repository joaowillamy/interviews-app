import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useCallback } from "react";

type Repo = {
  id: string;
  name: string;
  liked: boolean;
};

const queryKey = ["repos"];

async function fetchRepos(): Promise<Repo[]> {
  const response = await fetch(
    "https://api.github.com/users/joaowillamy/repos?per_page=10&sort=updated&direction=desc"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch repos");
  }

  const data = await response.json();

  return data.map(({ id, name }: { id: string; name: string }) => ({
    id,
    name,
    liked: false,
  }));
}

function useRepos() {
  return useQuery({
    queryKey,
    queryFn: fetchRepos,
  });
}

// Selects only the ids — the list component only re-renders when the ids change
function useRepoIds() {
  return useQuery({
    queryKey,
    queryFn: fetchRepos,
    select: (repos) => repos.map((r) => r.id),
  });
}

// Each item subscribes only to its own slice of the cache
function useRepo(id: string) {
  return useQuery({
    queryKey,
    queryFn: fetchRepos,
    select: (repos) => repos.find((r) => r.id === id),
  });
}

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 500));

type ParamMutation = { repoId: string; liked: boolean };

function useLikeRepo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (_params: ParamMutation) => {
      await wait();
      throw new Error("simulated error");
    },
    onMutate: async (param) => {
      await queryClient.cancelQueries({ queryKey });

      const previousRepos = queryClient.getQueryData<Repo[]>(queryKey);

      queryClient.setQueryData<Repo[]>(queryKey, (repos = []) =>
        repos.map((repo) =>
          repo.id === param.repoId ? { ...repo, liked: !repo.liked } : repo
        )
      );

      return { previousRepos };
    },
    onError: (_error, _params, context) => {
      queryClient.setQueryData(queryKey, context?.previousRepos);
    },
  });
}

type RepoItemProps = {
  id: string;
};

// No memo needed: this component only re-renders when its own repo slice changes
function RepoItem({ id }: RepoItemProps) {
  const { data: repo } = useRepo(id);
  const { mutate } = useLikeRepo();

  const handleLike = useCallback(() => {
    if (repo) mutate({ repoId: repo.id, liked: !repo.liked });
  }, [mutate, repo]);

  if (!repo) return null;

  console.log("Render:", repo.name);

  return (
    <div>
      <span>{repo.name}</span>{" "}
      <button onClick={handleLike}>
        {repo.liked ? "❤️ Unlike" : "🤍 Like"}
      </button>
    </div>
  );
}

function AppContent() {
  const { data: ids, isPending, isError } = useRepoIds();

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error loading repos</p>;

  return (
    <>
      {ids?.map((id) => (
        <RepoItem key={id} id={id} />
      ))}
    </>
  );
}

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
