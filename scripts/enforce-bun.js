if (process.env.npm_execpath && !process.env.npm_execpath.includes('bun')) {
  console.error('Error: Please use Bun as the package manager.')
  console.error('Install Bun: https://bun.sh')
  process.exit(1)
}
