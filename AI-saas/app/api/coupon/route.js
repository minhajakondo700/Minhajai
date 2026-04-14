let users = {}

export async function POST(req) {
  const { code, user } = await req.json()

  if(code === 'Minhaj007'){
    users[user] = 'premium'
    return Response.json({ success:true })
  }

  return Response.json({ success:false })
}