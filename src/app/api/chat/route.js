export async function POST(request) {
  try {
    const { message, chatUUID } = await request.json();
    
    const response = await fetch(`http://localhost:8080/chat/${chatUUID}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Account-Id': '12345'
      },
      body: JSON.stringify({
        type: "user",
        content_string: message
      })
    });

    if (!response.ok) {
      throw new Error(`Backend responded with status: ${response.status}`);
    }

    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    console.error('API Error:', error);
    return Response.json({ error: 'Failed to send message' }, { status: 500 });
  }
}