Bare.exitCode = 3

Bare.on('exit', () => {
  const deadline = Date.now() + 200

  while (Date.now() < deadline);
})

Bare.IPC.end()
