const bedrock = require('bedrock-protocol')

const client = bedrock.createClient({
  host: 'nexuscraftgrub.playserver.pro',
  port: 38915,
  username: 'AFK_Bot',
  offline: true,
  version: '1.21.23'
})

client.on('join', () => {
  console.log('Bot berhasil masuk!')

  setInterval(() => {
    console.log('Masih online...')
  }, 30000)
})

client.on('spawn', () => {
  console.log('Spawned!')
})

client.on('disconnect', console.log)
client.on('error', console.log)
