// Conventional Commits with the types listed in AGENTS.md ("Commits").
export default {
  extends: ['@commitlint/config-conventional'],
  // Dependabot capitalizes "Bump" and dependabot.yml has no setting for it. Skip only its own
  // bump commits: that exact subject shape together with its sign-off trailer.
  ignores: [
    (message) =>
      /^chore: Bump \S+ from \S+ to \S+\r?\n/.test(message) &&
      /^Signed-off-by: dependabot\[bot\] <support@github\.com>\r?$/m.test(message),
  ],
  rules: {
    'type-enum': [2, 'always', ['content', 'docs', 'feat', 'fix', 'chore']],
    'header-max-length': [2, 'always', 72],
    'body-max-line-length': [1, 'always', 100],
  },
};
