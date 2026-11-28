import ghpages from 'gh-pages';

const token = process.env.GITHUB_TOKEN;
const repository = process.env.GITHUB_REPOSITORY;
const repo = token && repository
  ? `https://x-access-token:${token}@github.com/${repository}.git`
  : undefined;

ghpages.publish(
  'dist',
  {
    dotfiles: true,
    cname: 'riaura.ai',
    message: 'Deploy to GitHub Pages',
    ...(process.env.GITHUB_ACTIONS
      ? {
          user: {
            name: 'github-actions[bot]',
            email: '41898282+github-actions[bot]@users.noreply.github.com',
          },
        }
      : {}),
    ...(repo ? { repo } : {}),
  },
  (error) => {
    if (error) {
      console.error(error);
      process.exit(1);
    }
  },
);
